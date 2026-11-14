<div align="center">

# Agent Setup

*Observed workstation state behind Playground*

[Repository](../../README.md) · [Skills inventory](../reference/skills-inventory.md)

</div>

## Current DSH setup — 2026-11-14

This checkout now contains two separate DSH bundles: `@playground/eli5` 1.0.0
and `@playground/reforger` 1.2.0. Both are npm-private (`private: true`), while
this GitHub repository remains public. See the [DSH plugin guide](../guides/dsh-plugins.md)
for local installation, features, and verification limits.

ELI5 adds plain-talk instructions. Reforger adds Settings → MCP & Plugins and
a Skills sidebar. Neither bundle includes MCP credentials or server definitions.
The installed state belongs to the current DSH profile, not the repository.

## Earlier workstation snapshot — 2026-11-03

The observations below were checked on 2026-11-03, not rechecked for this DSH
update. They must not be used as a current cross-host inventory.

## Command-line tools and npm

Neither `claude` nor `codex` was found on `PATH` in the checked shell. `npm`
was available; `npm list -g --depth=0` and `npm list --depth=0` both returned
empty at that time. These are historical observations, not a fresh package
inventory; the older package cleanup document is not included in this repo.

These checks describe this shell. They do not establish whether an editor or
hosted agent provides an agent runtime independently.

## Skills and plugins

| Scope | Observed state |
|---|---|
| Project skills | Legacy `.agents/skills/` files are locally deleted but remain tracked in Git; fresh clones still contain them. |
| Claude user skills | `~/.claude/skills/` and `~/.agents/skills/` are absent. |
| Codex user skills | `~/.codex/skills/.system/` contains five system skills: `imagegen`, `openai-docs`, `review-agent`, `skill-creator`, and `skill-installer`. |
| Claude plugins | `installed_plugins.json` records `claude-mem@thedotmack` 15.5.0, but its cache directory is absent. The Claude CLI was not found on `PATH`. |
| Codex plugins | The remaining `claude-mem` entries in `config.toml` are disabled. The cache contains OpenAI-curated plugin packages, but a cache entry alone does not mean a plugin is enabled. |

The [Skills inventory](../reference/skills-inventory.md) has the observed paths
and plugin names. The [plugin skills catalog](../reference/plugin-skills.md)
describes older bundles for reference only.

## Memory and configuration

Agent configuration is user-local and may contain credentials or private
endpoints. Inspect only the fields needed for a task and redact them before
sharing. A plugin registry entry, cached package, or config declaration does
not prove that a runtime is installed, enabled, authenticated, or healthy.

## If project skills are added later

Use `.agents/skills/<skill-name>/` as the canonical project location. If Claude
Code is installed and needs a compatibility path, `.claude/skills/` may point
to the canonical directories with NTFS junctions. See [Skill layout](../architecture/skill-layout.md)
and [Skill development](../workflows/skill-development.md). Verify the
runtime's current discovery rules before relying on this convention.

## Privacy

Memory, transcripts, caches, and diagnostic artifacts can contain personal or
sensitive data. Avoid placing secrets in them; check the actual retention and
exclusion behavior before relying on a privacy setting.
