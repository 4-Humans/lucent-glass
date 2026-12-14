// Builds theme.css for release from the working source: drops comments and empty lines, adds a short header
// with the licence notices that must travel with the file. Strings and token boundaries are kept.
// Usage: node tools/build.mjs <source.css>   (writes ./theme.css)
import fs from 'node:fs';

const src = process.argv[2];
if (!src) { console.error('usage: node tools/build.mjs <source.css>'); process.exit(1); }
const s = fs.readFileSync(src, 'utf8');
let out = '';
for (let i = 0; i < s.length; i++) {
  const c = s[i];
  if (c === '/' && s[i + 1] === '*') {
    const e = s.indexOf('*/', i + 2);
    if (e < 0) throw new Error('unclosed comment at ' + i);
    // a comment between two tokens keeps them apart
    const prev = out.slice(-1), next = s[e + 2] || '';
    if (/[\w%.-]/.test(prev) && /[\w%.-]/.test(next)) out += ' ';
    i = e + 1; continue;
  }
  if (c === '"' || c === "'") {
    let j = i + 1;
    while (j < s.length && s[j] !== c) { if (s[j] === '\\') j++; if (s[j] === '\n') throw new Error('unclosed string at ' + i); j++; }
    if (j >= s.length) throw new Error('unclosed string at ' + i);
    out += s.slice(i, j + 1); i = j; continue;
  }
  out += c;
}
const lines = out.split('\n').map(l => l.replace(/\s+$/, '')).filter(l => l.trim() !== '');
const manifest = JSON.parse(fs.readFileSync(new URL('../manifest.json', import.meta.url), 'utf8'));
const header = `/*! Lucent Glass ${manifest.version}, a theme for Obsidian by 4 Humans (https://4humans.io). Apache License 2.0, see LICENSE and NOTICE.

Includes icon shapes from Lucide (file, chevrons-up-down), ISC License:
Copyright (c) 2026 Lucide Icons and Contributors
Permission to use, copy, modify, and/or distribute this software for any purpose with or without fee is hereby granted,
provided that the above copyright notice and this permission notice appear in all copies.
THE SOFTWARE IS PROVIDED "AS IS" AND THE AUTHOR DISCLAIMS ALL WARRANTIES WITH REGARD TO THIS SOFTWARE INCLUDING ALL IMPLIED
WARRANTIES OF MERCHANTABILITY AND FITNESS. IN NO EVENT SHALL THE AUTHOR BE LIABLE FOR ANY SPECIAL, DIRECT, INDIRECT, OR
CONSEQUENTIAL DAMAGES OR ANY DAMAGES WHATSOEVER RESULTING FROM LOSS OF USE, DATA OR PROFITS, WHETHER IN AN ACTION OF CONTRACT,
NEGLIGENCE OR OTHER TORTIOUS ACTION, ARISING OUT OF OR IN CONNECTION WITH THE USE OR PERFORMANCE OF THIS SOFTWARE.

Includes icon shapes from Feather by way of Lucide (search, x, chevron-right), MIT License:
Copyright (c) 2013-present Cole Bemis
Permission is hereby granted, free of charge, to any person obtaining a copy of this software and associated documentation
files (the "Software"), to deal in the Software without restriction, including without limitation the rights to use, copy,
modify, merge, publish, distribute, sublicense, and/or sell copies of the Software, and to permit persons to whom the Software
is furnished to do so, subject to the following conditions:
The above copyright notice and this permission notice shall be included in all copies or substantial portions of the Software.
THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES
OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE
LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR
IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE. */`;
const text = header + '\n' + lines.join('\n') + '\n';
fs.writeFileSync(new URL('../theme.css', import.meta.url), text);
console.log('theme.css', Buffer.byteLength(text), 'bytes');
