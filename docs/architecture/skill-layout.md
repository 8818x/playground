# Project skill layout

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

If an agent needs `.claude/skills/` to discover skills, use links to the same
`.agents/skills/` folders rather than making a second editable copy. On Windows,
a directory junction can provide that link.

Check the agent's discovery rules before adding links. A discovered skill is
available to load; discovery does not run all of its checks.

## Safe link maintenance

1. Verify a link's target before replacing it.
2. Test a change on one link before applying it to a group.
3. Remove only the link, not the target directory. Do not recursively delete
   through a junction.
4. Check which agents use a shared skill before removing it.

## Keep plugins separate

`eli5/` and `reforger/` are DSH plugin folders, not project skill folders.
Keep their package files there. See [Plugins and project skills](../reference/skills-inventory.md)
and [Skill development](../workflows/skill-development.md).
