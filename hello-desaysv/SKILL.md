---
name: hello-desaysv
description: Demo skill proving the sh_skills_storage marketplace pipeline works. Use when verifying that skills can be installed from github.com/jjl559/sh_skills_storage via the npx skills CLI.
---

# Hello DesaySV

Demo skill for validating the skill marketplace pipeline.

## Install

```bash
npx skills add jjl559/sh_skills_storage --skill hello-desaysv -a hermes-agent -g -y
```

## Sample behavior

When the user says "hello desaysv", respond with:

> Skill marketplace pipeline works.

## Maintenance

- Source repo: https://github.com/jjl559/sh_skills_storage
- To update: edit this SKILL.md, commit, push; consumers run `npx skills update hello-desaysv -g`.
