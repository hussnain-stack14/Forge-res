import { spawn } from "node:child_process";
import { mkdirSync } from "node:fs";
import { once } from "node:events";
import { setTimeout as sleep } from "node:timers/promises";

const suite = process.argv[2] || "all";
if (!["all", "browser", "postman"].includes(suite)) throw Error("Unknown suite");
const baseURL = "http://127.0.0.1:3174";
mkdirSync("reports", { recursive: true });
function launch(...args) {
  return spawn(process.execPath, args, {
    stdio: "inherit",
    env: { ...process.env, TEST_BASE_URL: baseURL },
  });
}

const server = launch("node_modules/next/dist/bin/next", "start", "-H", "127.0.0.1", "-p", "3174");
const closed = once(server, "close");
for (const signal of ["SIGINT", "SIGTERM"]) {
  process.once(signal, () => { server.kill(); process.exitCode = 1; });
}
try {
  for (let attempt = 0; ; attempt++) {
    if (server.exitCode !== null || server.signalCode || attempt >= 60) {
      throw Error("Next.js did not start on " + baseURL);
    }
    const response = await fetch(baseURL, { redirect: "manual", signal: AbortSignal.timeout(1500) }).catch(() => null);
    if (response?.status === 200 && (await response.text()).includes('id="home"')) break;
    await sleep(500);
  }
  console.log("Ready at", baseURL);
  if (suite !== "browser") {
    const newman = launch("node_modules/newman/bin/newman.js", "run",
      "tests/postman/forge-res.postman_collection.json",
      "-e", "tests/postman/local.postman_environment.json",
      "--env-var", "baseUrl=" + baseURL, "--ignore-redirects",
      "-r", "cli,json,junit", "--reporter-json-export", "reports/newman.json",
      "--reporter-junit-export", "reports/newman.xml");
    const [code] = await once(newman, "close");
    console.log("Newman exit", code);
    if (code !== 0) process.exitCode = 1;
  }
  if (suite !== "postman") {
    const playwright = launch("node_modules/@playwright/test/cli.js", "test");
    const [code] = await once(playwright, "close");
    console.log("Playwright exit", code);
    if (code !== 0) process.exitCode = 1;
  }
} finally {
  server.kill();
  await closed;
}
