# ELI5

Asks the DSH agent to give short, plain answers.

**Package:** `@playground/eli5` · **Version:** 1.0.0

## What changes

ELI5 adds instructions asking the agent to:

- Use small words, short sentences, and only necessary detail.
- Say what changed, whether it worked, and what to do next.
- Offer at most two choices, with a recommendation.
- Keep paths and commands exact.

These are style instructions, not a guarantee about every answer. ELI5 adds
no tools or permissions. It is separate from [Reforger](../reforger/README.md).

## Install and use

Follow the [installation guide](../docs/guides/dsh-plugins.md#install-from-this-repo).
Use DSH's plugin manager to enable or disable ELI5. If the result says
`restart-required`, close and reopen DSH. Keep the installed source folder
in place.

Start a fresh session and ask for a brief answer to check the style.

## Change the prompt

Edit the text in [index.js](index.js), then reload the plugin through DSH's
plugin manager. Restart DSH if requested and test in a fresh session.
Editing ELI5 does not require changes to Reforger.

For maintainers: this Host-only plugin runs in DSH, not in the browser.
It registers the `eli5:mode` system-prompt section at order `10250`.

## Check the source

From the repo root, run:

```powershell
node --check eli5/index.js
```

This checks JavaScript syntax, not whether DSH has loaded the prompt.
No dependencies, install scripts, secrets, or build step are required.
English and Thai display metadata are included.

The GitHub repo is public. The manifest's `"private": true` blocks npm
publication; it does not hide the source.
