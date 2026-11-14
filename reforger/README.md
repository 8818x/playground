# Reforger

MCP and plugin controls in DSH Settings, plus a searchable Skills sidebar.

**Package:** `@playground/reforger` · **Version:** 1.2.0

Reforger is separate from [ELI5](../eli5/README.md).
Follow the [installation guide](../docs/guides/dsh-plugins.md#install-from-this-repo)
to install it. Keep its source folder in place. If DSH reports
`restart-required`, close and reopen the app.

## Settings → MCP & Plugins

### MCP servers

Search servers by name, see their connection states, and turn them on or off.
The list comes from DSH's MCP manager. Switches change the current profile's
settings, not just the open workspace.

Reforger does not add servers or store credentials.

### Installed plugins

Search external plugins and turn their grouped entries on or off. If a change
needs a restart, the page shows a notice; the saved change is not live yet.

**After an error:** reopen the page to check the saved state. A switch can
appear changed even when its request failed.

**If Reforger disappears:** open DSH's built-in plugin manager and turn it
back on. Turning off Reforger can remove its own controls.

## Right sidebar → Skills

1. Search by skill name or description.
2. Filter with **All**, **User**, **This workspace**, or **Bundled**.
3. Click a skill name to read its full description and path, when available.

Descriptions start at two lines. The list contains skills the user can invoke
in the current session; it may omit skills that only the model can invoke.
It does not offer skill on/off switches, author details, or validity checks.

## Known limits

### Skill badges can be wrong

Scope is inferred from paths, not confirmed by DSH origin metadata:

| Path supplied by DSH | Current label |
|---|---|
| No path | Bundled, although a missing path does not prove this origin. |
| App archive or resource path | Bundled |
| Contains `.dsh/skills` or `.agents/skills` | User, even when that folder is inside the workspace. |
| Other path inside the open workspace | This workspace |
| Other path, with a known workspace | User |
| Other path, with no known workspace | No badge |

The User-folder check runs before the workspace check. This can mislabel
workspace skills. Treat badges as hints, not proof of where a skill came from.

### The external-plugin list is based on names

Reforger hides packages named `@deepseek-ai/*`. That naming rule does not prove
whether a plugin came with DSH. For generic include rows, it uses the last
part of the entry ID as the display name. The list loads when the Settings
section opens; reopen it to fetch the latest state.

Plugin switches call `setPluginEnabled` for each entry in a group. The display
can change even after a failed request; always recheck state after an error.

## Check the plugin

From the repo root, run:

```powershell
node --check reforger/client.js
node --check reforger/index.js
```

Then check the actual DSH UI: both Settings headings, both searches, plugin
rows, switch outcomes, all four skill filters, and expanded descriptions.
Check the Skills pane at narrow and wide widths.
Syntax checks alone do not prove that the UI loaded or a switch worked.

## Artwork and packaging

[icon.png](icon.png) is user-supplied artwork. Confirm redistribution rights
before reusing it; original authorship and license have not been established.
The [preview](docs/preview.svg) is an illustration, not a screenshot.

The GitHub repo is public. The manifest's `"private": true` blocks npm
publication; it does not hide the source.
