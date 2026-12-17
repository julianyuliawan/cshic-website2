// Builds a static snapshot of the site for GitHub Pages (custom domain cshic.org).
//
// The app is a TanStack Start + Nitro server build (Vercel preset), which GitHub
// Pages cannot run. This script keeps that build untouched: it runs the normal
// production build, starts the built server locally, saves the server-rendered
// HTML for "/" (and the generated web manifest) into the static output, and
// writes the result to ./pages-dist together with CNAME and .nojekyll.
//
// Usage: node scripts/build-github-pages.mjs   (run "npm ci" first)

import { spawn, spawnSync } from "node:child_process";
import { cpSync, existsSync, mkdirSync, rmSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";

const root = resolve(new URL("..", import.meta.url).pathname);
const outDir = join(root, "pages-dist");
const staticDir = join(root, ".vercel/output/static");
const serverEntry = join(root, ".vercel/output/functions/__server.func/index.mjs");
const domain = "cshic.org";
const port = 8099;
const base = `http://127.0.0.1:${port}`;

function run(cmd, args) {
  const r = spawnSync(cmd, args, { cwd: root, stdio: "inherit", env: process.env });
  if (r.status !== 0) throw new Error(`${cmd} ${args.join(" ")} failed (${r.status})`);
}

async function waitFor(url, tries = 60) {
  for (let i = 0; i < tries; i++) {
    try {
      const res = await fetch(url);
      if (res.ok) return;
    } catch {}
    await new Promise((r) => setTimeout(r, 500));
  }
  throw new Error(`Server did not become ready at ${url}`);
}

async function getText(path) {
  const res = await fetch(base + path);
  if (!res.ok) throw new Error(`GET ${path} -> ${res.status}`);
  return await res.text();
}

run("npm", ["run", "build"]);
if (!existsSync(serverEntry) || !existsSync(staticDir)) {
  throw new Error("Expected Nitro Vercel output (.vercel/output) was not produced");
}

const srvx = join(root, "node_modules/.bin/srvx");
const server = spawn(srvx, ["--host", "127.0.0.1", "--port", String(port), serverEntry], {
  cwd: root,
  stdio: "inherit",
});

try {
  await waitFor(base + "/");
  let indexHtml = await getText("/");
  if (!indexHtml.includes("<html") || !/\/assets\//.test(indexHtml)) {
    throw new Error("Rendered / did not look like the site HTML");
  }
  let manifest = null;
  try {
    manifest = await getText("/__grok/manifest.webmanifest");
  } catch (err) {
    console.warn("manifest not captured:", err.message);
  }

  rmSync(outDir, { recursive: true, force: true });
  mkdirSync(outDir, { recursive: true });
  cpSync(staticDir, outDir, { recursive: true });
  // The platform head injector strips og:url and does not re-add it, so add it
  // here for the static GitHub Pages output.
  if (!/property="og:url"/.test(indexHtml)) {
    indexHtml = indexHtml.replace(/<\/head>/i, '<meta property="og:url" content="https://cshic.org/"/></head>');
  }
  writeFileSync(join(outDir, "index.html"), indexHtml);
  // GitHub Pages serves 404.html for unknown paths.
  writeFileSync(join(outDir, "404.html"), indexHtml);
  if (manifest) {
    mkdirSync(join(outDir, "__grok"), { recursive: true });
    writeFileSync(join(outDir, "__grok/manifest.webmanifest"), manifest);
  }
  writeFileSync(join(outDir, "CNAME"), domain + "\n");
  writeFileSync(join(outDir, ".nojekyll"), "");
  console.log(`Static site written to ${outDir}`);
} finally {
  server.kill("SIGTERM");
}
