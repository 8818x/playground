# Playground

Two plugins for DeepSeek Harness (DSH), plus guides for setup and skills.

| Plugin | What it does | Package | Version |
|---|---|---|---|
| [ELI5](eli5/README.md) | Asks the agent to give short, plain answers. | `@playground/eli5` | 1.0.0 |
| [Reforger](reforger/README.md) | Adds MCP and plugin controls in Settings, and a searchable Skills sidebar. | `@playground/reforger` | 1.2.0 |

The plugins are separate. Install either one or both.

## Install in DSH

1. Open this checkout in DSH.
2. Ask the agent to install `eli5`, `reforger`, or both as local bundles.
3. Check the install result. If it says `restart-required`, close and reopen
   DSH; refreshing the page is not enough.

Local installs link to these folders. Keep them in place. Before moving or
renaming a folder, remove its installation through DSH's plugin manager.
No npm publishing, build step, or separate web server is needed.
See the [installation guide](docs/guides/dsh-plugins.md) for exact package names
and checks.

## Public source, no npm publishing

This GitHub repo is **public**. Both plugin manifests set `"private": true`,
which blocks npm publication; it does not hide the source on GitHub.

The plugins do not include MCP server definitions or API keys. Reforger uses
the current DSH profile's services. ELI5 changes answer style, not permissions
or available tools. Keep credentials, profile settings, session data, and local
backups out of Git.

## Documentation

### Use the plugins

- [Install and check the plugins](docs/guides/dsh-plugins.md)
- [ELI5: change the answer style](eli5/README.md)
- [Reforger: MCP, plugins, and Skills](reforger/README.md)
- [Find and use skills](docs/guides/using-the-skills.md)

### Setup and maintenance

- [Set up DSH](docs/setup/agent-setup.md) — choose, install, and enable the plugins.
- [Plugins, skills, and MCP servers](docs/reference/skills-inventory.md) — what this
  kit runs, and packages and tasks the plugins support.
- [Project skill layout](docs/architecture/skill-layout.md) — where project skills belong.
- [Skill development](docs/workflows/skill-development.md) — how to change project skills.
- [Skill-pack reference](docs/reference/plugin-skills.md) — descriptions of additional skill packs.
- [Changelog](docs/history/README.md) — plugin changes.

## License

See [LICENSE](LICENSE). The Reforger PNG icon was supplied by the repository
owner; this repository does not establish the original artist or its license.
Confirm redistribution rights before reusing that artwork elsewhere.
Alongside the source, retain this notice when sharing the icon.

See the [changelog](docs/history/README.md) for plugin versions and changes.
