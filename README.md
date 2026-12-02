# sh_skills_storage — Skill 市场

基于 [skills.sh CLI](https://skills.sh)（`npx skills`）的 Agent Skill 分发仓库。任何 AI 编码/对话 Agent（Hermes、Claude Code、Codex、Cursor 等）都可以一条命令安装这里的技能。

## 目录（技能列表）

| 技能 | 说明 | 安装命令 |
|---|---|---|
| hello-desaysv | 演示技能，验证市场管线可用 | `npx skills add jjl559/sh_skills_storage --skill hello-desaysv -a hermes-agent -g -y` |
| weekly-report | 从 git 历史生成开发周报 | `npx skills add jjl559/sh_skills_storage --skill weekly-report -a hermes-agent -g -y` |

安装全部技能：

```bash
npx skills add jjl559/sh_skills_storage --skill '*' -a hermes-agent -g -y
```

> 其他 Agent 把 `-a hermes-agent` 换成对应名字（claude-code / codex / cursor / ...），或省略 `-a` 交互勾选。

## 仓库结构约定

每个技能一个顶层目录，目录内必须有 `SKILL.md`（YAML frontmatter 含 `name` 和 `description`）：

```
sh_skills_storage/
├── README.md
├── hello-desaysv/
│   └── SKILL.md
└── weekly-report/
    └── SKILL.md
```

## 如何发布新技能

1. 本地脚手架（可选）：`npx skills init <技能名>`
2. 按上面结构在本仓库新建 `<技能名>/SKILL.md`，frontmatter 至少包含：

   ```yaml
   ---
   name: <技能名，与目录同名，小写连字符>
   description: <什么时候用这个技能，触发词写清楚——Agent 靠它决定是否加载>
   ---
   ```

3. 更新本 README 的目录表格
4. `git push`，即刻生效——使用方无需等待任何审核：

   ```bash
   npx skills add jjl559/sh_skills_storage --skill <技能名> -a hermes-agent -g -y
   ```

## 使用方说明

- 安装位置：技能实体落在 `~/.agents/skills/<名字>/`，并自动链接到所选 Agent 目录（Hermes 为 `~/.hermes/skills/`）
- 更新：`npx skills update <名字> -g`
- 卸载：`npx skills remove <名字> -g -y`
- 查看已装：`npx skills ls`
- 安装输出里若出现 `skipped: <Agent>` 字样，说明没链接到该 Agent，检查是否带了 `-g` 和 `-a`
