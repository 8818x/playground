# Playground

Notes on how DeepSeek Harness and DS Bot are set up on this machine: which
skills are installed, how MCP servers are attached, and what changed.

This repo holds no plugins, packages, or build steps.

## How tools reach an agent

MCP servers are not defined in a DSH profile any more. They are **DS Bot
capabilities**, attached to Bots and loaded through the `mcp-suite` pack:

| Capability | What the agent gets |
|---|---|
| `craft-anything` | Inspecting apps, binaries, archives, and runtime behavior. |
| `blender-mcp` | Blender scene control. |
| `context7-mcp` | Current library and framework documentation. |
| `firecrawl` | Web search, scraping, and crawling. |
| `playwright` | Browser automation through Microsoft Edge. |

The desktop DSH profile has zero MCP servers. `codebase_memory` and
`claude-mem` were uninstalled from the machine. See
[Plugins, skills, and MCP servers](docs/reference/skills-inventory.md).

## Documentation

- [Find and use skills](docs/guides/using-the-skills.md)
- [Plugins, skills, and MCP servers](docs/reference/skills-inventory.md) — what
  this kit runs, and what changed.
- [Skill-pack reference](docs/reference/plugin-skills.md) — third-party packs you
  can install.
- [Skill layout](docs/architecture/skill-layout.md) — where skills belong.
- [Skill development](docs/workflows/skill-development.md) — how to write and check one.
- [Set up DSH and DS Bot](docs/setup/agent-setup.md) — install the app, attach tools.
- [Changelog](docs/history/README.md) — what changed and when.

## License

See [LICENSE](LICENSE).
