# DSH plugins

Updated 2026-11-14. Playground contains two independent local bundles:

| Folder | Package | Version | Entry |
|---|---|---|---|
| [eli5](../../eli5/README.md) | `@playground/eli5` | 1.0.0 | `eli5` |
| [reforger](../../reforger/README.md) | `@playground/reforger` | 1.2.0 | `reforger` |

Both manifests have `"private": true`. This prevents npm publication; the GitHub
repository remains public. Do not run `npm publish` or commit local credentials.

## Install from this checkout

1. Open DSH and ask the agent to install the desired folder as a local bundle
   using its absolute path. Use DSH's plugin manager, not a copied profile patch.
2. Check the result. `applied` and `restart-required` are different outcomes.
3. If a restart is required, close and reopen DSH. Keep linked folders in place.
4. Check the built-in plugin manager for the exact installed package and state.

No dependency installation or build is required for these source bundles.
Do not start a separate web server for Reforger. Remove a linked installation
through DSH before moving or renaming its source folder.

## What each one does

ELI5 adds a global plain-talk prompt section. Its text is in
[eli5/index.js](../../eli5/index.js).

Reforger adds **Settings → MCP & Plugins** and a right-sidebar **Skills** tab.
MCP switches operate at profile scope; Skills is a catalog viewer with search,
filters, and expandable descriptions, not a skill enable/disable manager.
External-plugin controls use Loader entry IDs. See the
[Reforger README](../../reforger/README.md) for filter, scope, and error-state limits.

## Verification

- Run `node --check` on both Host entry files and Reforger's client file.
- Parse manifests and locale JSON; verify `private` is the boolean `true`.
- Check exported icons and referenced detail assets exist.
- Inspect the actual DSH UI after reload/restart. Test searches, filters,
  expansion, and switch outcomes. Never disable Reforger as a casual test of
  the very panel needed to re-enable it; use the built-in manager for recovery.

Static checks do not prove a live reload, API success, or visual correctness.
Keep profile files, API keys, attachments other than intended artwork, caches,
and rename backups out of Git. Reforger reads existing MCP configuration and
must not copy credentials into its bundle.
