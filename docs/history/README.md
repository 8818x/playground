# Changelog

## 2026-11-28

### ELI5 and Reforger retired

The user no longer uses either plugin. Both were removed from this repo and
from the DSH desktop profile.

- ELI5 1.0.0 and Reforger 1.2.0 source folders are gone.
- The `@playground` junctions left in `~/.dsh/profiles/desktop/node_modules`
  were removed. Neither plugin was referenced by the profile patch or lockfile,
  so nothing else changed.

### Project skill pack removed

The `.agents/skills` pack and its `scripts/check-docs.sh` count guard were
removed. DSH now reads skills from the DS Bot capability set and
`~/.dsh/skills`, not from this repo.

### Tools documented as capabilities

The docs described MCP servers defined under a `mcp-manager` entry in a DSH
profile. That entry is gone: `codebase_memory` and `claude-mem` were uninstalled
from the machine, and the remaining five servers are DS Bot capabilities served
by the `mcp-suite` pack.

## 2026-11-14

### ELI5 1.0.0

- Added plain-answer instructions: small words, short sentences, clear next steps,
  and at most two choices with a recommendation.
- Kept paths and commands exact.

### Reforger 1.2.0

- Added **Settings → MCP & Plugins** with searches and on/off switches.
- Added a **Skills** sidebar with search, four filters, and expandable descriptions.
- Added a PNG icon and an illustrated plugin preview.
- Documented the limits of skill badges, external-plugin filtering, and switch states.

Both plugin packages blocked npm publication with `"private": true`.
