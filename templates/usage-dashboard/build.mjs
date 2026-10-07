import { build } from 'esbuild';
import { mkdir, writeFile } from 'node:fs/promises';
await mkdir('dist', { recursive: true });
await build({ entryPoints: ['main.jsx'], outfile: 'dist/app.js', bundle: true, minify: true, format: 'esm', jsx: 'automatic', platform: 'browser', define: { 'process.env.NODE_ENV': '"production"' } });
await writeFile('dist/index.html', '<!doctype html><html lang="en"><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Agent Factory Usage</title><body><div id="root"></div><script type="module" src="/app.js"></script></body></html>');
