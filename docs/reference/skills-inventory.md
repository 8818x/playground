<div align="center">

# Skills and plugin inventory

*Observed user-scope and project-scope state*

[Repository](../../README.md) · [Agent setup](../setup/agent-setup.md) · [Using the skills](../guides/using-the-skills.md)

</div>

## Current DSH view — 2026-11-14

The new additions are `@playground/eli5` 1.0.0 and `@playground/reforger` 1.2.0.
The legacy project skill pack remains tracked in Git. Reforger reads the open session's user-invocable
skill catalog, including visible User, Bundled, and workspace skills. Catalog
size can change by session and is not fixed at 35. Office skills and `dsh-doc`
come from DSH packages; this repo does not carry their source.

Scope labels currently use path heuristics, including a Bundled fallback for
missing paths. They are not authoritative install-origin metadata. See the
[Reforger limits](../../reforger/README.md) before relying on the badges.

## Earlier workstation snapshot — 2026-11-03

The observations below were not rechecked as part of the DSH plugin work.
They record files and configuration, not proof of a working runtime.

## Project scope

Git retains the six legacy project skills under `.agents/skills/`. Their
files are locally deleted in the current working tree, but the deletions are
not included in this DSH plugin upload. A fresh clone still has the pack;
its discovery and behavior have not been revalidated in DSH. The two new
plugin folders do not bundle additional project skills.

## Claude Code user scope (`~/.claude`)

- `~/.claude/skills/` is absent.
- `plugins/installed_plugins.json` contains one record:
  `claude-mem@thedotmack` version `15.5.0`, scope `user`.
- Its recorded cache path under `plugins/cache/` is absent. The Claude CLI was
  also not found on `PATH` in the checked shell, so the record does not
  establish an available plugin runtime.

## Codex user scope (`~/.codex`)

### System skills

`~/.codex/skills/.system/` contains these five bundled skills:

- `imagegen`
- `openai-docs`
- `review-agent`
- `skill-creator`
- `skill-installer`

There are no other skill directories under `~/.codex/skills/` in this snapshot.

### Plugins

No enabled plugin entry was found in `config.toml`. The remaining `claude-mem`
plugin and MCP entries are disabled. The cache still contains these packages;
cache presence does not enable them:

| Package | Cached version |
|---|---:|
| `google-drive` | `0.1.22` |
| `openai-templates` | `0.1.1` |
| `plugin-management` | `0.1.0` |
| `sites` | `1.1.2` |
| `work-pets` | `0.1.6` |

## CLI and npm

Neither `claude` nor `codex` was found on `PATH` in the checked shell. Both the
global and project-level npm package lists were empty in that earlier check.
This is not a current npm inventory. The older cleanup document is not included
in this repository.

## Earlier plugin catalog

The detailed skill-by-skill list in [Plugin skills catalog](plugin-skills.md)
describes a 2026-10-24 snapshot. It is historical and is not the current
installed skill list.
