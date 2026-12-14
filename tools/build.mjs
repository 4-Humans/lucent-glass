// Builds theme.css for release from the working source: drops comments, lays the rules out one declaration per line
// with two-space indents, and adds a short header. Strings (including data: URLs) are kept byte for byte.
// Usage: node tools/build.mjs <source.css>   (writes ./theme.css)
import fs from 'node:fs';

const src = process.argv[2];
if (!src) { console.error('usage: node tools/build.mjs <source.css>'); process.exit(1); }
const s = fs.readFileSync(src, 'utf8');

// 1. Tokens: strings stay whole, comments go (leaving a space so tokens never join), runs of whitespace become one space.
const parts = []; // { t: 'str' | 'ch' | 'ws', v }
for (let i = 0; i < s.length; i++) {
  const c = s[i];
  if (c === '/' && s[i + 1] === '*') {
    const e = s.indexOf('*/', i + 2);
    if (e < 0) throw new Error('unclosed comment at ' + i);
    parts.push({ t: 'ws', v: ' ' }); i = e + 1; continue;
  }
  if (c === '"' || c === "'") {
    let j = i + 1;
    while (j < s.length && s[j] !== c) { if (s[j] === '\\') j++; if (s[j] === '\n') throw new Error('unclosed string at ' + i); j++; }
    if (j >= s.length) throw new Error('unclosed string at ' + i);
    parts.push({ t: 'str', v: s.slice(i, j + 1) }); i = j; continue;
  }
  if (/\s/.test(c)) { parts.push({ t: 'ws', v: ' ' }); continue; }
  parts.push({ t: 'ch', v: c });
}

// 2. Layout: '{' opens a block, ';' ends a declaration, '}' closes; selector lists split at top-level commas.
const out = []; let buf = ''; let depth = 0; let paren = 0; const IND = '  ';
const clean = x => x.replace(/ +/g, ' ').trim();
const ind = () => IND.repeat(depth);
const selector = x => {
  const list = []; let cur = ''; let p = 0;
  for (const ch of x) { if (ch === '(' || ch === '[') p++; if (ch === ')' || ch === ']') p--; if (ch === ',' && p === 0) { list.push(cur); cur = ''; } else cur += ch; }
  list.push(cur);
  return list.map(clean).join(',\n' + ind());
};
for (const { t, v } of parts) {
  if (t === 'ws') { if (buf && !buf.endsWith(' ')) buf += ' '; continue; }
  if (t === 'str') { buf += v; continue; }
  if (v === '(') paren++;
  if (v === ')') paren--;
  if (paren > 0) { buf += v; continue; }
  if (v === '{') { const sel = clean(buf); out.push(ind() + (sel.startsWith('@') ? sel : selector(sel)) + ' {'); depth++; buf = ''; continue; }
  if (v === ';') { const d = clean(buf); if (d) out.push(ind() + d + ';'); buf = ''; continue; }
  if (v === '}') { const d = clean(buf); if (d) out.push(ind() + d + ';'); depth--; if (depth < 0) throw new Error('unbalanced }'); out.push(ind() + '}'); buf = ''; continue; }
  buf += v;
}
if (depth !== 0 || paren !== 0 || clean(buf)) throw new Error('unbalanced source');

// 3. Declarations get "prop: value" spacing; a blank line between top-level rules.
const body = [];
for (const l of out) {
  const m = l.match(/^(\s*)(--[\w-]+|[a-z-]+)\s*:\s*(.*);$/);
  body.push(m && !l.trim().startsWith('@') ? `${m[1]}${m[2]}: ${m[3]};` : l);
  if (l === '}') body.push('');
}
const manifest = JSON.parse(fs.readFileSync(new URL('../manifest.json', import.meta.url), 'utf8'));
const header = `/*! Lucent Glass ${manifest.version}, a theme for Obsidian by 4 Humans (https://4humans.io). Apache License 2.0, see LICENSE and NOTICE.
All icons in this file are drawn by 4 Humans. */`;
const text = header + '\n\n' + body.join('\n').replace(/\n+$/, '') + '\n';
fs.writeFileSync(new URL('../theme.css', import.meta.url), text);
console.log('theme.css', Buffer.byteLength(text), 'bytes,', text.split('\n').length, 'lines');
