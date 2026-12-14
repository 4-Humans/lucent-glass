// Builds theme.css for release from the working source: drops comments and empty lines, adds a short header.
// Usage: node tools/build.mjs <source.css>   (writes ./theme.css)
import fs from 'node:fs';

const src = process.argv[2];
if (!src) { console.error('usage: node tools/build.mjs <source.css>'); process.exit(1); }
const s = fs.readFileSync(src, 'utf8');
let out = '';
for (let i = 0; i < s.length; i++) {
  const c = s[i];
  if (c === '/' && s[i + 1] === '*') { const e = s.indexOf('*/', i + 2); if (e < 0) throw new Error('unclosed comment at ' + i); i = e + 1; continue; }
  if (c === '"' || c === "'") { let j = i + 1; while (j < s.length && s[j] !== c) { if (s[j] === '\\') j++; j++; } out += s.slice(i, j + 1); i = j; continue; }
  out += c;
}
const lines = out.split('\n').map(l => l.replace(/\s+$/, '')).filter(l => l.trim() !== '');
const manifest = JSON.parse(fs.readFileSync(new URL('../manifest.json', import.meta.url), 'utf8'));
const header = `/* Lucent Glass ${manifest.version} — a theme for Obsidian by 4 Humans (https://4humans.io). Apache License 2.0, see LICENSE and NOTICE. */`;
fs.writeFileSync(new URL('../theme.css', import.meta.url), header + '\n' + lines.join('\n') + '\n');
console.log('theme.css', Buffer.byteLength(header + '\n' + lines.join('\n') + '\n'), 'bytes');
