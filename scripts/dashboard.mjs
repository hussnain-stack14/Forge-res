import { spawnSync } from "node:child_process";
import { readFileSync, writeFileSync, mkdirSync, rmSync, existsSync } from "node:fs";

const read = file => readFileSync(file, "utf8");
const json = file => JSON.parse(read(file));
const start = Date.now();
mkdirSync("reports", {recursive:true});
for (const file of ["browser.json","newman.json","browser.xml","newman.xml","html/index.html","index.html"]) {
  rmSync("reports/"+file, {force:true});
}
function run(...args) {
  const result = spawnSync(process.execPath, args, {stdio:"inherit"});
  if (result.error) console.error(result.error);
  return result.status ?? 1;
}
const build = run(process.env.npm_execpath, "run", "build");
const exit = build || run("scripts/verify.mjs");
function report(name) {
  try { return json("reports/"+name+".json"); }
  catch { return {}; }
}
const executions = report("newman").run?.executions ?? [];
const browser = report("browser");
const cases = json("tests/postman/forge-res.postman_collection.json").item;
const baseline = read("docs/testing/evidence/baseline/newman.xml");
const rows = cases.map(({name,request}) => {
  const events = executions.filter(e=>e.item.name===name);
  const checks = events.flatMap(e=>e.assertions ?? []);
  const error = checks.find(c=>c.error)?.error?.message;
  const status = error ? "Failed" : !checks.length ? "Blocked" :
    checks.some(c=>c.skipped) ? "Skipped" : "Passed";
  const actual = events.map(e=>e.response ? e.response.code+" "+e.response.status : "No response").join(" → ");
  const previous = baseline.split("\n").find(line=>line.includes('<testsuite name="'+name.slice(0,5)));
  return [name,request.description.split("Expected result\n\n").pop(),status,
    [actual,error || (status==="Passed"?"Assertion matched":"")].filter(Boolean).join(" • "),
    events.reduce((sum,e)=>sum+(e.response?.responseTime??0),0),
    previous ? previous.includes('failures="0"')?"Passed":"Failed":"—"];
});
function specs(s) {
  return [...s.specs??[], ...(s.suites??[]).flatMap(specs)];
}
const prior = read("docs/testing/evidence/baseline/browser.xml");
const titles = [...read("tests/browser/restaurant.spec.mjs").matchAll(/test\("([^"]+)"/g)];
for (const [,title] of titles) {
  const result = specs(browser).find(s=>s.title===title)?.tests[0]?.results.at(-1);
  const status = ({passed:"Passed",skipped:"Skipped",failed:"Failed",timedOut:"Failed"})[result?.status]??"Blocked";
  const old = prior.split("<testcase ").slice(1).find(part=>part.includes(title));
  rows.push(["Playwright",title,status,result?.error?.message?.replace(/\x1b\[[0-9;]*m/g,"") ||
    (status==="Passed"?"All browser assertions matched":result?.status),result?.duration,old?old.includes("<failure")?"Failed":"Passed":"—"]);
}
const esc = value=>String(value??"No result").replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;");
const count = (status,index=2)=>rows.filter(r=>r[index]===status).length;
const rate = index=>(100*count("Passed",index)/rows.length).toFixed(1)+"%";
const links = ["html/index.html","newman.json","browser.json","newman.xml","browser.xml"].filter(f=>existsSync("reports/"+f));
const defects = rows.filter(r=>r[5]==="Failed"||r[2]==="Failed");
// Include the archived teaching runs only when the evidence is present.
const demo = "docs/testing/evidence/live-ci-demo";
function liveComparison() {
  if (!existsSync(demo+"/summary.json")) return "";
  const runs = json(demo+"/summary.json");
  return `<h2>Live CI demonstration · 23 December 2026</h2>
  <p>PR #1 provides the starting point. PR #2 introduced and restored the price.
  Each run failed verification. <a href="../${demo}/index.html">Open evidence</a></p>
  <article><table><tr><th>Run</th><th>Commit</th><th>TC-06</th><th>Passed</th><th>Failures</th></tr>
  ${runs.map(run=>`<tr><td>${esc(run.stage)}</td><td>${esc(run.sha.slice(0,7))}</td>
    <td class="${run.price==="Passed"?"Passed":"Failed"}">${esc(run.price)}</td>
    <td>${esc(run.passed)}/25 (${esc(run.rate)})</td><td>${esc(run.failed.join(", "))}</td></tr>`).join("")}
  </table></article>`;
}
writeFileSync("reports/index.html",`<!doctype html><meta charset="utf-8"><title>Forge | Test report</title>
<style>body{margin:4% auto;width:92%;max-width:1300px;background:#f3f5f8;color:#152c40;font:16px/1.5 system-ui}
header{background:#122d42;color:white;padding:28px;border-radius:14px}h1{margin:6px 0}strong{color:#ffc477}
table{border-collapse:collapse;background:white;width:100%;font-size:14px}td,th{padding:14px;text-align:left;border-bottom:1px solid #dde4ed;vertical-align:top;overflow-wrap:anywhere}th{background:#dae5ef}td:nth-child(2){width:32%}td:nth-child(4){max-width:350px;white-space:pre-wrap}
.Failed,.Blocked{color:#ac2332}.Passed{color:#00634b}a{margin-right:20px;color:#075f91}article{overflow:auto}table{min-width:800px}</style>
<header>FORGE / QUALITY REPORT &nbsp; ${new Date(start).toISOString()} &nbsp; ${((Date.now()-start)/1000).toFixed(1)} s
<h1><strong>${rate(2)}</strong> passed &nbsp; ${rows.length} cases</h1>
${["Passed","Failed","Skipped","Blocked"].map(s=>s+" "+count(s)).join(" &nbsp; / &nbsp; ")}
<br>Baseline ${rate(5)} → Current regression ${rate(2)} &nbsp; · &nbsp; ${build?"Build failed":exit?"Verification failed":"Verification completed"}</header>
${liveComparison()}
<h2>Defect review</h2>${defects.map(r=>esc(r[0]==="Playwright"?r[1]:r[0])+" — "+(r[2]==="Passed"?"Fixed on retest":r[2]==="Failed"?"Open":"Awaiting retest")).join("<br>")}
<p>${links.map(f=>'<a href="'+f+'">'+f+'</a>').join("")}</p>
<article><table><tr><th>Case</th><th>Expected</th><th>Current</th><th>Observed</th><th>ms</th><th>Baseline</th></tr>
${rows.map(row=>'<tr class="'+row[2]+'">'+row.map(cell=>'<td>'+esc(cell)+'</td>').join("")+'</tr>').join("")}</table></article>
<p>HTTP times sum response times. Browser times include test setup. Percentages use all planned cases.</p>`);
console.log("reports/index.html",rate(2));
process.exitCode = exit || Number(count("Passed")!==rows.length);
