# Set up DSH and DS Bot

Two layers are involved:

- **DeepSeek Harness (DSH)** is the app and its profile.
- **DS Bot** runs the team of Bots on top of DSH. It supplies MCP servers as
  capabilities, not as profile entries.

No plugin from this repo needs installing. ELI5 and Reforger are retired; see
the [changelog](../history/README.md).

## Install

1. Install the DeepSeek Harness desktop app.
2. Add the `ds-bot` bundle to the DSH profile.
3. Start DS Bot and open its web UI.

## Attach MCP tools

Attach capabilities to a Bot instead of editing a profile:

- `mcp-suite` is one pack holding all five servers: `craft-anything`,
  `blender-mcp`, `context7-mcp`, `firecrawl`, `playwright`.
- A Bot can hold the pack Always on, or In catalog so tools load only when a
  task needs them and drop afterwards.

Check the capability list before assuming a tool exists. The desktop profile
should have no `mcp-manager` entry.

## Keep credentials separate

Do not put API keys, profile settings, session data, or backups in this repo.
Use the credential store for secrets.

## Check the setup

- DSH starts and the DS Bot UI loads.
- The Bot you are testing lists the capabilities you attached.
- A tool call that needs an MCP server succeeds.

A page that renders is not proof that a tool works; run one real call.
