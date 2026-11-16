# Plugins, skills, and MCP servers

## MCP servers

| Server | Transport | What it gives the agent |
|---|---|---|
| `firecrawl` | streamable-http | Web search, scraping, and structured data. |
| `codebase_memory` | stdio | A code graph of an indexed repo: symbols, call paths, architecture. |
| `context7` | streamable-http | Current library and framework documentation. |
| `playwright` | stdio | Browser control, driven through Microsoft Edge. |
| `craft_anything` | stdio | Inspection of apps, binaries, archives, and runtime behavior. |
| `blender` | stdio | Blender scene control through `blender-mcp`. |

Define servers under the `mcp-manager` entry in your DSH profile, for example
`~/.dsh/profiles/<name>/cordis.patch.yml`. Reforger's **Settings → MCP &
Plugins** page lists them with a search box and a switch per server.

`context7` and `firecrawl` authenticate with a header. Put the key in DSH's
credential store and reference it in the profile:

```yaml
headers:
  Authorization: Bearer ${credential:DSH_CONTEXT7_MCP_KEY}
```

## DSH plugins

| Plugin | Package | Version | Purpose |
|---|---|---|---|
| [ELI5](../../eli5/README.md) | `@playground/eli5` | 1.0.0 | Short, plain answers. |
| [Reforger](../../reforger/README.md) | `@playground/reforger` | 1.2.0 | MCP and plugin controls, plus a searchable Skills panel. |

Both packages use `"private": true` to block npm publication.
See the [installation guide](../guides/dsh-plugins.md).

## Installed skills

28 skills in the user scope, at `~/.dsh/skills/<skill-name>/`. Each is a folder
holding a `SKILL.md`. DSH loads them for every session in the profile.

### Design

| Skill | What it does |
|---|---|
| `impeccable` | Designs, critiques, audits, and polishes frontend interfaces. Covers hierarchy, layout, typography, color, motion, UX copy, accessibility, and design systems. |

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

The project skill pack covers these tasks:

| Skill | Task |
|---|---|
| `systematic-debugging` | Trace bugs, test failures, and performance problems. |
| `linux-troubleshooting` | Investigate Linux services, resources, and connectivity. |
| `windows-troubleshooting` | Investigate Windows crashes, slowness, and system issues. |
| `job-description-analyzer` | Break down a job description into requirements. |
| `jd-to-portfolio-tutor` | Plan portfolio work around a job description. |
| `portfolio-case-study-writer` | Write a portfolio case study. |

Project skills follow the [skill layout](../architecture/skill-layout.md).
Check the agent's skill menu before asking it to use a skill.

## Skills in Reforger

Reforger lists skills the user can invoke in the current session. The list can
change between sessions; it is not fixed at 35. Skills available only to the
model may not appear.

Use **All**, **User**, **This workspace**, and **Bundled** to filter the list.
Badges are inferred from paths and can be wrong. See
[Reforger's limits](../../reforger/README.md#known-limits) and the
[skill usage guide](../guides/using-the-skills.md).

The [skill-pack reference](plugin-skills.md) describes additional third-party
packs. They are not required by ELI5 or Reforger.
