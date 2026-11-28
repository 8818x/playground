# Add or improve a skill

Put user skills in `~/.dsh/skills/<skill-name>/` and project skills in
`.agents/skills/<skill-name>/`. Keep one editable copy; see
[Skill layout](../architecture/skill-layout.md) for compatibility links.

## Write the change

1. Start with a task the current instructions handle poorly. State what a good
   result looks like.
2. Write clear triggers and steps in `SKILL.md`. Include tool limits, allowed
   actions, and a check for completion.
3. Include every supporting file the instructions reference. Keep existing
   names unless a rename is required.
4. Add realistic test prompts and expected results under `evals/`.

## Check it

- Validate the frontmatter, JSON, relative links, and command syntax.
- Try the skill on the task that prompted the change.
- Compare the result with the expected behavior. A syntax pass alone is not enough.
- Check that related docs still match. State any checks you could not run.

Follow the [Agent Skills specification](https://agentskills.io/specification)
for packaging. A skill can use only the tools and permissions available to the
agent that loads it.

See [Find and use skills](../guides/using-the-skills.md) for how to brief the agent.
