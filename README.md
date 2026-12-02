# sh_skills_storage — Agent 技能市场

基于 [skills.sh CLI](https://skills.sh)（`npx skills`）的技能分发仓库。任何支持的 Agent（Hermes、Claude Code、Codex、Cursor 等）一条命令即可安装。

**在线市场**：<https://jjl559.github.io/sh_skills_storage/>（需在 Settings → Pages 启用 main / root；启用前也可克隆后本地打开 `index.html` 浏览）

## 快速安装

```bash
# 安装单个技能（以 Hermes 为例）
npx skills add jjl559/sh_skills_storage --skill weekly-report -a hermes-agent -g -y

# 安装全部技能
npx skills add jjl559/sh_skills_storage --skill '*' -a hermes-agent -g -y
```

其他 Agent 把 `-a hermes-agent` 换成对应名字（claude-code / codex / cursor / ...），或省略 `-a` 交互勾选。

更新 / 卸载 / 查看已装：

```bash
npx skills update <名字> -g
npx skills remove <名字> -g -y
npx skills ls
```

## 技能目录

自动生成的清单见 [skills.json](skills.json)（每次 push 由 GitHub Actions 更新），市场首页实时读取，push 即上架。

当前技能：

| 技能 | 说明 |
|---|---|
| hello-desaysv | 演示技能，验证市场管线可用 |
| weekly-report | 从 git 历史生成开发周报 |

## 发布新技能

三步：建目录 → 写 SKILL.md → push。完整样例和字段规范见 **[PUBLISHING.md](PUBLISHING.md)**。

每个技能一个顶层目录，目录内必须有 `SKILL.md`（YAML frontmatter 含 `name` 和 `description`）。`description` 写清"什么时候用"，Agent 靠它决定是否加载。

## 仓库结构

```
sh_skills_storage/
├── index.html                  # 市场首页（GitHub Pages 托管）
├── skills.json                 # 自动生成的技能目录（勿手改）
├── scripts/build_catalog.mjs   # 目录生成脚本
├── .github/workflows/catalog.yml
├── PUBLISHING.md               # 发布指南
├── README.md
└── <技能名>/SKILL.md            # 每个技能一个顶层目录
```

## 工作原理

- 安装走 skills CLI：`npx skills add` 从本仓库拉取技能，实体存到 `~/.agents/skills/`，并链接到所选 Agent 的技能目录（Hermes 为 `~/.hermes/skills/`）
- 市场页面零后端：`index.html` 直接从 raw.githubusercontent.com 读取 `skills.json` 和各 SKILL.md，搜索、详情、一键复制安装命令都在前端完成
- `skills.json` 由 GitHub Actions 在每次 push 后自动重建，页面随之自动上架新技能

## 使用方注意

- 安装输出里若出现 `skipped: <Agent>` 字样，说明没链接到该 Agent，检查是否带了 `-g` 和 `-a`
- Hermes 用户建议始终带 `-a hermes-agent -g`，装完 `ls ~/.hermes/skills/` 确认
