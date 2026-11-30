# Plugins, skills, and MCP servers

## MCP servers are capabilities now

MCP servers no longer live under an `mcp-manager` entry in a DSH profile. They
are **DS Bot capabilities** that you attach to a Bot:

| Capability | What it gives the agent |
|---|---|
| `craft-anything` | Inspecting apps, binaries, archives, and runtime behavior. |
| `blender-mcp` | Blender scene control. |
| `context7-mcp` | Current library and framework documentation. |
| `firecrawl` | Web search, scraping, and crawling. |
| `playwright` | Browser automation through Microsoft Edge. |

All five travel in the `mcp-suite` pack. A Bot can keep the pack Always on, or
In catalog so tools load only for the task at hand and drop afterwards.

`codebase_memory` and `claude-mem` were uninstalled from this machine on
2026-11-28. No copy of their profile config remains on disk.

The desktop DSH profile has zero MCP servers. If you still see an `mcp-manager`
entry in `~/.dsh/profiles/<name>/cordis.patch.yml`, it is stale.

## DSH plugins

This repo no longer ships any. ELI5 and Reforger were retired on 2026-11-28 and
removed from both the repo and the desktop profile. See the
[changelog](../history/README.md).

## Installed skills

30 skills in the user scope, at `~/.dsh/skills/<skill-name>/`. Each is a folder
holding a `SKILL.md`. DSH loads them for every session in the profile.

`~/.agents/skills/` holds two more (`find-skills`, `frontend-design`). There is
no `~/.claude/skills/` on this machine, so agents that read only that path see
neither.

Skills also arrive from DSH bundles and DS Bot capabilities — `office`, `dsh-doc`,
`official-plugins`, `personalized-pages`, `about-review`, `proactive-tasks`,
`tooling-docs-review` and others. They live inside the installed packages, not in
the folders above, and this inventory does not list them.

### Design

| Skill | What it does |
|---|---|
| `impeccable` | Designs, critiques, audits, and polishes frontend interfaces. Covers hierarchy, layout, typography, color, motion, UX copy, accessibility, and design systems. |
| `frontend-design` | Aesthetic direction and typography for new or reshaped UI. |

### Planning and specs

| Skill | What it does |
|---|---|
| `ask-matt` | "Which skill fits my situation?" A router over the pack. |
| `grill-me` | Relentless interview to stress-test a plan. |
| `grilling` | The same idea, alternate phrasing. |
| `grill-with-docs` | Interview that sharpens a plan and writes ADRs and a glossary as it goes. |
| `to-spec` | Turns the current conversation into a published spec. |
| `to-tickets` | Breaks a plan into small tickets with explicit blocking edges. |
| `to-questionnaire` | Turns an unanswerable decision into a questionnaire for someone else. |
| `wayfinder` | Plans work too big for one session as decision tickets. |
| `implement` | Implements a piece of work from a spec or tickets. |
| `implement-spec` | Implements specifically the output of `to-spec` / `to-tickets`. |
| `prototype` | Builds a throwaway prototype to answer one design question. |
| `improve-codebase-architecture` | Scans for structural improvements and shows an HTML report. |

### Code quality

| Skill | What it does |
|---|---|
| `code-review` | Reviews changes on two axes: repo standards, and did it match the spec. |
| `diagnosing-bugs` | Structured diagnosis loop for hard bugs and slow code. |
| `tdd` | Test-first development: red, green, refactor. |
| `codebase-design` | Vocabulary for designing deep modules. Where seams and interfaces go. |
| `domain-modeling` | Builds a glossary and ADRs for a project's terms. |
| `research` | Investigates a question against primary sources, saves findings as Markdown. |
| `retro` | Retrospective on a coding session. What to keep doing, what to stop. |
| `pr` | Writes the PR body. |
| `triage` | Moves issues and PRs through a triage state machine into agent-ready briefs. |

### Documentation

| Skill | What it does |
|---|---|
| `create-readme` | Writes a README.md for the current project, from the code and workspace. |
| `documentation-and-adrs` | Records decisions as ADRs and finds docs that drifted from the code they describe. |

### Working with agents

| Skill | What it does |
|---|---|
| `handoff` | Compresses the conversation into a handoff doc for another agent. |
| `writing-for-agents` | How to write documents (skills, AGENTS.md, CLAUDE.md) that agents follow. |
| `teach` | Teaches a concept inside the workspace. |
| `wait-what` | "Stop, that explanation didn't land, try again." |
| `setup-matt-pocock-skills` | One-time config: issue tracker, triage labels, doc layout. |
| `wizard` | Generates an interactive bash wizard for steps only a human can do. |

## Project skills

This repo keeps no project skill pack. The former `.agents/skills` folder
(`systematic-debugging`, `linux-troubleshooting`, `windows-troubleshooting`,
`job-description-analyzer`, `jd-to-portfolio-tutor`,
`portfolio-case-study-writer`) was removed on 2026-11-28.

To add a new one, follow the [skill layout](../architecture/skill-layout.md).
Check the agent's skill menu before asking it to use a skill.

## Finding skills in the UI

DSH's built-in plugin manager is the place to check what is enabled. The retired
Reforger panel that used to list skills in the right sidebar is gone.

The [skill-pack reference](plugin-skills.md) describes additional third-party
packs you can install yourself.
