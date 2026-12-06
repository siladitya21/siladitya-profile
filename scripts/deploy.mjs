// Copies the production build to the repo root for GitHub Pages.
//
// GitHub Pages has no SPA fallback, so we also write:
//   - tutorials/**/index.html -> /tutorials/ and each course page load directly (200, not 404)
//   - 404.html              -> any other path (e.g. old /tutorials/courses/... links) still boots the app
//
// Usage: npm run deploy   (runs `ng build` first)
import { cpSync, copyFileSync, mkdirSync, readdirSync, rmSync } from 'node:fs';
import { join } from 'node:path';

const root = process.cwd();
const out = join(root, 'dist', 'angular-guide', 'browser');

// Remove hashed bundles from the previous deploy so they don't pile up.
for (const file of readdirSync(root)) {
  if (/^(main|styles|chunk|polyfills)-[A-Z0-9]+\.(js|css)$/.test(file)) rmSync(join(root, file));
}

cpSync(out, root, { recursive: true });
copyFileSync(join(out, 'index.html'), join(root, '404.html'));
// Real pages for the tutorial routes so they return 200 (not the 404 fallback).
for (const dir of ['tutorials', 'tutorials/angular', 'tutorials/node', 'tutorials/spartacus']) {
  mkdirSync(join(root, dir), { recursive: true });
  copyFileSync(join(out, 'index.html'), join(root, dir, 'index.html'));
}

console.log('Deployed build to repo root (+ 404.html and tutorials/**/index.html).');
