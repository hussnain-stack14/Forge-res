// Fail closed if a Vercel build is requested outside the Git integration.
if (process.env.VERCEL === '1' && process.env.VERCEL_GIT_COMMIT_REF === 'demo/forge-price-ci') {
  throw new Error('This CI demonstration branch must never deploy.');
}

/** @type {import('next').NextConfig} */
const nextConfig = {
  /* config options here */
  reactCompiler: true,
};

export default nextConfig;
