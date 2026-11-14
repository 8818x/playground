# ELI5

`@playground/eli5` 1.0.0 — a Host-only DSH plugin for short, plain answers.
This is separate from [Reforger](../reforger/README.md).

## Behavior

Registers the `eli5:mode` system-prompt section at order `10250`. It asks for:

- Small words, short sentences, and only necessary detail.
- What changed, whether it worked, and what to do next.
- At most two choices, with a recommendation.
- Exact paths and commands.

The exact text lives in [index.js](index.js). This is a style instruction,
not a guarantee about every answer. It grants no tools or permissions.

## Install and edit

Ask DSH to install this folder as a local bundle. Use DSH's plugin manager to
enable or disable it. If it reports `restart-required`, close and reopen DSH.
Keep the linked folder in place after installation.

Edit [index.js](index.js) to change the prompt. Do not rename or edit Reforger
when working on ELI5. Check fresh-session behavior after reloading the plugin.

## Checks and packaging

Run `node --check eli5/index.js` from the repository root. Then check that the
ELI5 entry is enabled in DSH and ask for a brief answer. Syntax alone does not
prove the prompt is live.

No dependencies, install scripts, secrets, or build step are required.
The manifest has `"private": true` to block npm publication. Source remains
visible in the public GitHub repo. English and Thai display metadata are shipped.
See the [shared guide](../docs/guides/dsh-plugins.md) for both plugins.
