# Install and check the DSH plugins

Playground contains two separate plugins. Install either one or both.

| Plugin | Package | Version | Folder |
|---|---|---|---|
| [ELI5](../../eli5/README.md) | `@playground/eli5` | 1.0.0 | `eli5` |
| [Reforger](../../reforger/README.md) | `@playground/reforger` | 1.2.0 | `reforger` |

ELI5 asks the agent to use short, plain answers. Reforger adds
**Settings → MCP & Plugins** and a right-sidebar **Skills** tab.
A DSH bundle is a folder that DSH can install as a plugin package.

## Install from this repo

1. Open the repo in DSH and ask the agent to install the desired plugin:

   ```text
   Use DSH's plugin manager to install @playground/eli5 from the eli5 folder in this workspace.
   ```

   For Reforger:

   ```text
   Use DSH's plugin manager to install @playground/reforger from the reforger folder in this workspace.
   ```

2. Read the install result:

   | Result | What to do |
   |---|---|
   | `applied` | Check the plugin in DSH. |
   | `restart-required` | Close and reopen DSH, then check the plugin. A page refresh is not enough. |

3. Open DSH's built-in plugin manager. Check the package name and whether it is
   enabled. Do not copy profile patches by hand to install these bundles.

These plugins need no dependency installation, build step, npm publication,
or separate web server. A local install links to its source folder, so keep
that folder in place. Remove the installation through DSH before moving or
renaming the folder.

## Check that they work

- **ELI5:** start a fresh session and ask for a brief answer. The plugin asks
  for a style; it cannot guarantee that every response follows it.
- **Reforger Settings:** open **MCP & Plugins**. Check both searches, the
  server states, plugin rows, and switch results.
- **Reforger Skills:** open the right-sidebar tab. Test all four filters and
  click a skill name to expand its description and any available path.

MCP switches affect the current DSH profile, not just the open workspace.
Skills has no enable/disable control. Its scope badges and the external-plugin
filter can be wrong; see [Reforger's known limits](../../reforger/README.md#known-limits).

If a switch reports an error, reopen the page and check the saved state.
If you turn off Reforger and its panel disappears, use DSH's built-in plugin
manager to turn it back on.

## Checks for maintainers

From the repo root, run:

```powershell
node --check eli5/index.js
node --check reforger/index.js
node --check reforger/client.js
```

Also parse the manifests and locale JSON, check that referenced icons and
detail assets exist, and verify that `private` is the boolean `true`.
These file checks do not prove that the UI loaded or a switch worked.
Check the actual DSH UI after reloading or restarting.

## Keep secrets out of Git

The GitHub repo is public. Both manifests use `"private": true` to prevent
npm publication, not to hide the source. Do not run `npm publish`.

Do not commit profile files, API keys, caches, rename backups, or unrelated
attachments. Reforger reads existing MCP settings; it must not copy credentials
into its folder.

Updated 2026-11-14.
