<div align="center">

# Project skill layout

*Current state and the intended layout if project skills return*

[Repository](../../README.md) · [Agent setup](../setup/agent-setup.md)

</div>

## Current state

Git still tracks the legacy `.agents/skills/` pack and `scripts/check-docs.sh`.
Those files are locally deleted in the working tree, but these deletions are
not included in the DSH plugin upload. A fresh clone therefore still contains
them. The two DSH bundles do not add project skills. The layout below is the
convention for maintaining project skills; runtime discovery must be checked
in the active host. See the [skills inventory](../reference/skills-inventory.md).

## Intended layout

Keep one committed copy of each project skill in `.agents/skills/`. If a
supported Claude Code runtime needs the alternate discovery path,
`.claude/skills/` may contain local NTFS junctions into those canonical
directories. Avoid maintaining two editable copies, which can drift and change
agent behavior through discovery.

```text
.agents/skills/<skill-name>/SKILL.md   canonical project skill
.claude/skills/<skill-name>/           optional local compatibility junction
```

Verify discovery behavior for the installed agent version before relying on
these paths. Discovery makes instructions available; it does not run every
check automatically.

## Authority

When project skills exist, `.agents/skills/<skill-name>/SKILL.md` is their
operational source of truth. Human documentation explains how to use and
maintain them. If the two disagree, fix the documentation or the skill so they
match. User-scope installations and plugin skills live outside this checkout;
see [Agent Setup](../setup/agent-setup.md).

## Safe link maintenance

If compatibility junctions are created in a future setup:

1. Create a junction and verify its target before removing any old path.
2. Pilot the command on one skill before applying it to a batch.
3. Never recursively delete through a junction; remove the junction itself.
4. Confirm every consumer before removing a canonical skill that other
   harnesses may read directly.
