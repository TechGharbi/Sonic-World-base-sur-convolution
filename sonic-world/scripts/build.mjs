#!/usr/bin/env node
/**
 * Bundle the project back into ONE self-contained HTML file (dist/sonic-world.html).
 *
 * index.html is the single source of truth for load order: every local
 * <link rel="stylesheet" href="css/..."> and <script src="js/..."></script>
 * is inlined in the exact order it appears. Remote tags (Google Fonts, three.js
 * CDN) are left untouched. No dependencies - Node >= 18 only.
 */
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const read = (p) => readFileSync(join(root, p), 'utf8').replace(/\n$/, '');

let html = readFileSync(join(root, 'index.html'), 'utf8');

const cssTag = /<link rel="stylesheet" href="(css\/[^"]+)">\n?/g;
const jsTag = /<script src="(js\/[^"]+)"><\/script>\n?/g;

const cssFiles = [...html.matchAll(cssTag)].map((m) => m[1]);
const jsFiles = [...html.matchAll(jsTag)].map((m) => m[1]);
if (!cssFiles.length || !jsFiles.length) throw new Error('No local css/js tags found in index.html');

const css = cssFiles.map(read).join('\n');
const js = jsFiles.map(read).join('\n');
if (/<\/script/i.test(js)) throw new Error('A JS file contains "</script" - cannot inline safely');

// first local <link> becomes the <style> block, the others disappear (same cascade order)
let first = true;
html = html.replace(cssTag, () => (first ? ((first = false), `<style>\n${css}\n</style>\n`) : ''));
// first local <script> becomes the one inline <script>, the others disappear (same execution order)
first = true;
html = html.replace(jsTag, () => (first ? ((first = false), `<script>\n${js}\n</script>\n`) : ''));

mkdirSync(join(root, 'dist'), { recursive: true });
const out = join(root, 'dist', 'sonic-world.html');
writeFileSync(out, html);
console.log(`Built ${out}\n  css: ${cssFiles.length} files, js: ${jsFiles.length} files, ${(html.length / 1024).toFixed(0)} KB`);
