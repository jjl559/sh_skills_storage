# 发布指南 — 如何向本市场发布技能

三步发布，push 即上架，无审核环节。

## 1. 创建技能目录

克隆仓库（只需一次），然后为技能建一个顶层目录，目录名 = 技能名（小写、连字符）：

```bash
git clone git@github.com:jjl559/sh_skills_storage.git
cd sh_skills_storage
mkdir my-first-skill
```

> 也可以用脚手架生成模板：`npx skills init my-first-skill`

## 2. 编写 SKILL.md

目录里必须有 `SKILL.md`，开头是 YAML frontmatter，样例：

```markdown
---
name: my-first-skill
description: 一句话说清"什么时候用这个技能"，包含触发词。Agent 靠这段话决定是否加载，写得越具体越容易被正确触发。
---

# My First Skill

这里写给 Agent 的操作指南：步骤、命令、规则、注意事项。

## 步骤

1. 第一步做什么
2. 第二步做什么

## 规则

- 必须……
- 禁止……
```

要点：

- `name` 与目录名一致
- `description` 是触发器：写"Use when …"式的触发条件，不要只写功能介绍
- 正文是给 Agent 读的指令，不是给人的宣传文案；写命令就写完整可复制的命令
- 可选字段：`license`、`metadata` 等，不影响安装

## 3. 提交并推送

```bash
git add my-first-skill
git commit -m "add skill: my-first-skill"
git push
```

push 后 GitHub Actions 会自动重新生成 `skills.json`，市场首页（index.html）随即显示新技能，无需其他操作。

## 完整样例（可直接照抄改名）

一个真实可发布的技能长这样 —— 本仓库的 `weekly-report/`：

```
weekly-report/
└── SKILL.md      # frontmatter(name+description) + 给 Agent 的操作步骤
```

技能可以带附属文件（脚本、模板、参考文档），都放在同一目录内：

```
my-skill/
├── SKILL.md
├── scripts/helper.py
└── references/api.md
```

SKILL.md 里用相对路径引用它们即可。

## 目录会被忽略的情况

以下目录不会出现在市场里：以 `.` 或 `_` 开头的目录、`scripts/`、`node_modules/`。

## 验证发布结果

```bash
# 列出仓库里 CLI 能识别的技能
npx skills add jjl559/sh_skills_storage --list

# 安装测试
npx skills add jjl559/sh_skills_storage --skill my-first-skill -a hermes-agent -g -y
```

## 更新与下架

- 更新：改 SKILL.md → push；使用方运行 `npx skills update <名字> -g`
- 下架：删除技能目录 → push（已安装的用户不受影响，直到他们卸载）
