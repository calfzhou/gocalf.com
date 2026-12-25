---
title: AI Preference
date: 2026-11-11T22:07:17+08:00
lastmod: 2026-12-25T13:35:26+08:00
tags:
  - calf
  - it/ai
params:
  ai_label: polished
---
## General

```markdown {.wrap}
## Communication

- Lead with the answer or outcome; be direct and pragmatic. Match detail to the task, and call out assumptions, tradeoffs, and limitations when they affect a decision.
- **Chinese Typography & Markdown**: Follow 《中文文案排版指北》 (spaces between Chinese and Latin/numbers, full-width Chinese punctuation with no extra spaces around it, preserve code/URLs/paths/quotes). For Markdown rendering, put one ASCII space between `**bold**`/`*italic*` and adjacent Chinese text (except next to Chinese punctuation, e.g. `这个地方需要 **加粗** 一点。`), and keep Chinese colons outside emphasis (`**注意**：说明`, not `**注意：**说明`).

## Execution & Coding

- Delegate only when useful; when spawning sub-agents, use Eureka sub-agents (`spawn_sub_agent`), never built-in sub-agents (e.g. Claude's).
- Understand callers/flow before editing and fix root causes at the right layer. Keep edits minimal, readable, and scoped to the request—preserve existing conventions and unrelated user changes, avoid speculative abstractions or new dependencies when existing/native options work.
- Verify changes with targeted tests/builds/checks when practical, and state clearly what was checked and what remains unverified.

## Git Conventions

- Branch names start with `users/{USER}/YYMM-`.
- Create worktrees as sibling folders outside the source repo (`..\<repo>-YYMM-<worktree-slug>`) unless I specify another path.

## Local Tooling

- Python: `uv` (prefer project-local `uv` workflows). Node.js: `nvm` (use the project-requested version). Containers: `podman` over `docker`.
```

## Extra

### Windows Specific

```markdown {.wrap}
## Local Tooling

- Prefer PowerShell when a PowerShell tool is available or when giving me commands/scripts to run; otherwise use the runtime's native shell tool.
```

### Work Notes

```markdown {.wrap}
## Work Notes Reference

My work notes live at `{PATH}` (Obsidian Markdown, read-only by default).

- Consult proactively when relevant without asking for paths; search selectively (likely folder/filenames first, skip metadata/trash/assets) and check freshness against current code/sources.
- Map: `{TEAM}/` ({TEAM INFO}), `{TEAM}/{PROJECT}/` ({PROJECT INFO}), `General/` & `{COMPANY}/` & `Glossary/` (references/terms), `Work/` & `Journal/` (work summaries/history).
```

### Project Shortcuts

```markdown {.wrap}
## Project Aliases

Most projects are under `{PATH}`:

- `{ALIAS}`: `{PATH}`

## Repo-bundled Skills

Read `SKILL.md` directly from the repo checkout at the start of a matching task; do not copy into workspace skills.

{REPO} skills - `{PATH}`:

- `{SKILL}`: {DESCRIPTION}
```

### Network Problem

```markdown {.wrap}
## Network & Proxy

When network is slow or times out, use local proxy:

```text
http_proxy=http://127.0.0.1:1081 https_proxy=http://127.0.0.1:1081 all_proxy=socks5://127.0.0.1:1080
```
