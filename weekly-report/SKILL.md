---
name: weekly-report
description: Generate a developer weekly report from git history. Use when the user asks for a 周报, weekly report, or a summary of what was done this week across git repos.
---

# Weekly Report from Git History

Turn raw git logs into a structured weekly report (周报).

## Procedure

1. Ask (or infer) which repositories and time range. Default: current repo, last 7 days.
2. Collect commits authored by the user:

```bash
git log --since="7 days ago" --author="$(git config user.email)" \
  --pretty=format:"%ad %s" --date=short --all
```

3. Group commits by theme (feature / fix / refactor / docs / chore), not by day.
4. Output format (Chinese by default):

```
## 本周工作
### <主题1>
- 完成 xxx（commit: abc1234）
### <主题2>
- 修复 xxx

## 下周计划
- （向用户询问，或从 TODO/issue 推断）

## 风险与求助
- （无则写"无"）
```

## Rules

- Never invent commits that are not in the log.
- Keep each bullet to one line; merge duplicate/squashed commits.
- If the user wants English output, translate headings but keep commit hashes verbatim.
