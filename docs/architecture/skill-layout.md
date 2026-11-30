# Skill layout

## Where skills live

| Scope | Folder | Who sees it |
|---|---|---|
| User | `~/.dsh/skills/<skill-name>/` | Every session in the profile. |
| User, other agent | `~/.agents/skills/` | Agents that read that path. |
| Project | `.agents/skills/<skill-name>/` | Sessions working in that project. |

The user scope currently holds 30 skills. See
[Plugins, skills, and MCP servers](../reference/skills-inventory.md).

Keep one editable copy of each project skill:

```text
.agents/skills/<skill-name>/
├── SKILL.md
└── evals/                 optional test scenarios
```

`SKILL.md` holds the skill's instructions. Supporting files belong beside it.
Human-facing docs explain how to use and maintain the skill; keep them in sync
with its instructions.

## Compatibility links

Some agents only read `.claude/skills/`. If you need one of those, link to the
`.agents/skills/` folder rather than making a second editable copy; on Windows a
directory junction provides that link.

There is no `~/.claude/skills/` on this machine right now, so nothing is shared
that way. `~/.agents/skills/` holds `find-skills` and `frontend-design` and is
the copy to link from if an agent needs it.

Check the agent's discovery rules before adding links. A discovered skill is
available to load; discovery does not run all of its checks.

## Safe link maintenance

1. Verify a link's target before replacing it.
2. Test a change on one link before applying it to a group.
3. Remove only the link, not the target directory. Do not recursively delete
   through a junction.
4. Check which agents use a shared skill before removing it.

## Keep plugins out of skill folders

A DSH plugin is a package with `package.json` and a `cordis.patch.yml`, not a
skill. Do not put one inside a skills folder. See
[Plugins and project skills](../reference/skills-inventory.md) and
[Skill development](../workflows/skill-development.md).
