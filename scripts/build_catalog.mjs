#!/usr/bin/env node
// 扫描仓库内所有 <目录>/SKILL.md，生成 skills.json 目录清单。
// 由 GitHub Actions 在每次 push 后调用；也可本地运行：node scripts/build_catalog.mjs
import { readdirSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const SKIP = new Set(['node_modules', 'scripts', '.github', '.git']);

function parseFrontmatter(text) {
  const fm = { name: '', description: '' };
  const m = text.match(/^---\r?\n([\s\S]*?)\r?\n---/);
  if (!m) return fm;
  const lines = m[1].split(/\r?\n/);
  for (let i = 0; i < lines.length; i++) {
    const kv = lines[i].match(/^(name|description):\s*(.*)$/);
    if (!kv) continue;
    let val = kv[2].trim();
    if (val === '>' || val === '|' || val === '>-' || val === '|-' || val === '') {
      const buf = [];
      while (i + 1 < lines.length && (/^\s+\S/.test(lines[i + 1]) || lines[i + 1].trim() === '')) {
        buf.push(lines[++i].trim());
      }
      val = buf.join(' ').trim();
    }
    fm[kv[1]] = val.replace(/^["'](.*)["']$/, '$1');
  }
  return fm;
}

const skills = [];
for (const entry of readdirSync(root).sort()) {
  if (entry.startsWith('.') || entry.startsWith('_') || SKIP.has(entry)) continue;
  const dir = join(root, entry);
  if (!statSync(dir).isDirectory()) continue;
  const file = join(dir, 'SKILL.md');
  let text;
  try { text = readFileSync(file, 'utf8'); } catch { continue; }
  const fm = parseFrontmatter(text);
  skills.push({
    name: fm.name || entry,
    description: fm.description,
    path: `${entry}/SKILL.md`,
  });
}
skills.sort((a, b) => a.name.localeCompare(b.name));

const out = { updated: new Date().toISOString(), count: skills.length, skills };
writeFileSync(join(root, 'skills.json'), JSON.stringify(out, null, 2) + '\n');
console.log(`catalog: ${skills.length} skills ->`, skills.map(s => s.name).join(', '));
