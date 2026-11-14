# Reforger

`@playground/reforger` 1.2.0 — DSH Settings controls and a Skills sidebar.
This is separate from [ELI5](../eli5/README.md).

## Settings → MCP & Plugins

### MCP servers

Lists servers known to the MCP manager, their connection states, a name search,
and on/off switches. Switches update the current profile's MCP-manager settings;
they are not scoped to the current workspace. This bundle does not add servers
or store credentials.

### Installed plugins

Lists external plugin entries, groups them by package/name, and offers search
and enable/disable switches. Changes use `setPluginEnabled` for the grouped
Loader entry IDs. A restart notice means the saved change is not live yet.

**Current limits:** the external filter excludes `@deepseek-ai/*`; this is a
naming heuristic, not proof of install origin. Generic include rows use a suffix
of the entry ID for display. List data loads when the section mounts. Switches
currently update their local display even after a failed request, so reopen the
page to verify state after an error. Turning off Reforger can remove this UI;
use DSH's built-in plugin manager to turn it back on.

## Right sidebar → Skills

- Search skill names and descriptions.
- Filter with All, User, This workspace, and Bundled.
- Show descriptions in two lines; click a name to expand and show a path if supplied.
- Read the session's user-invocable catalog, not every model-only skill.

**Scope limits:** labels are inferred from paths, not authoritative origin data.
Pathless entries are currently treated as Bundled; missing paths alone do not
prove that origin. App archive/resource paths are treated as Bundled. Paths
containing `.dsh/skills` or `.agents/skills` are treated as User before the
workspace check, so workspace-local skills using those folders can be mislabeled.
Other workspace paths become This workspace. Unknown scope may have no badge.
There are no skill enable/disable, author, or validity controls.

## Install and verify

Ask DSH to install this folder as a local bundle. Keep the folder in place.
When DSH reports `restart-required`, close and reopen the app.

From the repository root, run `node --check reforger/client.js` and
`node --check reforger/index.js`. In DSH, verify both headings, both searches,
plugin rows, switch results, all four skill filters, and expansion at narrow
and wide pane widths. Syntax checks do not establish live UI success.

[icon.png](icon.png) is user-supplied artwork. Confirm redistribution rights
before reusing it; original authorship and license have not been established.
The [preview](docs/preview.svg) is an illustration, not a screenshot.
The manifest sets `"private": true` to block npm publishing, not GitHub access.
See the [shared guide](../docs/guides/dsh-plugins.md) for installation context.
