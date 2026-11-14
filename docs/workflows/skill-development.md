<div align="center">

# Skill development

*How to add or change a project skill without degrading it*

[Repository](../../README.md) · [Using the skills](../guides/using-the-skills.md)

</div>

Git retains a legacy project skill pack even though its files are locally
deleted in the current working tree; those deletions are not part of the DSH
plugin upload. When adding or maintaining a skill, put its source in
`.agents/skills/<skill-name>/`. If a supported Claude Code runtime needs a
compatibility path, use a local junction under `.claude/skills/`, not a second
editable copy. Verify the installed runtime's discovery behavior before
relying on either path.

1. Start from a real failure or a specific decision the current instructions
   handle poorly. Keep existing names so callers continue to find the skill.
2. Write clear frontmatter triggers and concise, self-contained steps. Include
   tool and access limits, a completion check, and every referenced local file.
3. Add realistic scenario prompts and expected behaviors under `evals/`.
   Compare old and new responses when evaluating a behavior change.
4. Validate frontmatter, JSON, local links, and command syntax. Check that
   inventory counts and links match files actually present. Run safe examples
   on the intended platform when available; report checks not run. The legacy
   `scripts/check-docs.sh` remains tracked but is locally deleted. Review it
   before use; it does not establish correctness of the new DSH bundles.
5. Review the diff and repeat the original scenario before claiming improvement.

The Codex system `skill-creator` may help when it is available in the current
host. Follow the [Agent Skills specification](https://agentskills.io/specification)
for packaging.
