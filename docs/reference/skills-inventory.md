# Plugins and project skills

## DSH plugins

| Plugin | Package | Version | Purpose |
|---|---|---|---|
| [ELI5](../../eli5/README.md) | `@playground/eli5` | 1.0.0 | Short, plain answers. |
| [Reforger](../../reforger/README.md) | `@playground/reforger` | 1.2.0 | MCP and plugin controls, plus a searchable Skills panel. |

Both packages use `"private": true` to block npm publication.
See the [installation guide](../guides/dsh-plugins.md).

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
