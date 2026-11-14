# Playground

Personal DeepSeek Harness (DSH) plugins and agent setup notes for Windows.

This GitHub repository is public. Both plugin manifests set `"private": true`
to prevent accidental npm publication; that flag does not make GitHub private.
Do not commit credentials, profile settings, session data, or local backups.

## DSH plugins

These are two separate plugins. ELI5 is not a rename of Reforger.

| Plugin | Package | Version | Purpose |
|---|---|---|---|
| [ELI5](eli5/README.md) | `@playground/eli5` | 1.0.0 | Adds a system-prompt section asking for short, plain answers. |
| [Reforger](reforger/README.md) | `@playground/reforger` | 1.2.0 | MCP and external-plugin controls in Settings; a searchable Skills sidebar. |

### Install from a local checkout

In DSH, ask the agent to install the bundle from the absolute path to `eli5`
or `reforger` in this checkout. These folders are DSH bundles, not standalone
web apps. No npm publishing or separate web server is needed.

If DSH reports `restart-required`, close and reopen DSH. A browser refresh is
not enough for that result. Local directory installs link the checkout, so keep
the folders in place and use DSH's plugin manager to remove or reinstall them.

## Documentation

- [DSH plugin guide](docs/guides/dsh-plugins.md) — features, installation, checks, and limits.
- [Agent setup](docs/setup/agent-setup.md) — current DSH setup and older host snapshots.
- [Using skills](docs/guides/using-the-skills.md) — the Skills panel and session availability.
- [Skills inventory](docs/reference/skills-inventory.md) — current DSH view and dated observations.
- [Project skill layout](docs/architecture/skill-layout.md) — convention if project skills are added.
- [Skill development](docs/workflows/skill-development.md) — guidance for project skill work.
- [Historical plugin skills catalog](docs/reference/plugin-skills.md) — not the current DSH catalog.
- [History](docs/history/README.md) — dated setup changes.

Git still tracks a legacy `.agents/skills/` pack and `scripts/check-docs.sh`.
They are locally deleted in the working tree; those deletions are not included
in this plugin upload. Fresh clones retain them. The new plugin folders do
not add project skills, and legacy skill behavior has not been revalidated.

## What is not included

The plugin folders do not include MCP server definitions or API keys. Reforger
reads the current DSH profile's services. ELI5 changes answer style, not access,
permissions, or the set of available tools. Neither folder ships project skills.

Local backups, experiments, and credentials are not part of the plugin upload.
See each plugin README for known limits and the checks still needed in DSH.

## License

See [LICENSE](LICENSE). The Reforger PNG icon was supplied by the repository
owner; this repository does not establish the original artist or its license.
Confirm redistribution rights before reusing that artwork elsewhere.
Alongside the source, retain this notice when sharing the icon.

Documentation updated 2026-11-14. Older workstation facts remain dated rather
than being presented as fresh checks.
