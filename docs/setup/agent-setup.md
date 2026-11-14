# Set up DSH

Use Playground's plugins to add plain answers, MCP and plugin controls, and
a searchable Skills panel to DeepSeek Harness (DSH).

## Choose the plugins

| Plugin | Use it for |
|---|---|
| [ELI5](../../eli5/README.md) | Short answers with small words and clear next steps. |
| [Reforger](../../reforger/README.md) | MCP and plugin controls in Settings, plus the Skills sidebar. |

Install either plugin or both. They do not depend on each other.

## Install

1. Open this repo in DSH.
2. Ask the agent to install the `eli5` or `reforger` folder as a local bundle.
3. If the result says `restart-required`, close and reopen DSH.
4. Open DSH's built-in plugin manager and check that the plugin is enabled.

See [Install and check the plugins](../guides/dsh-plugins.md) for the full steps.
Keep the source folders in place after installation. Remove a plugin through
DSH before moving or renaming its folder.

## Use Reforger

- Open **Settings → MCP & Plugins** to search servers and plugins and use their switches.
- Open **Skills** in the right sidebar to search skills and expand descriptions.

MCP switches affect the current DSH profile, not just one workspace.
Reforger uses existing MCP settings; it does not add servers or credentials.
See [known limits](../../reforger/README.md#known-limits) before relying on badges
or a switch display after an error.

## Keep credentials separate

Do not put API keys, profile settings, session data, or backups in the repo.
Use DSH's credential store for secrets. Both plugin manifests use
`"private": true` to block npm publication; the GitHub repo remains public.
