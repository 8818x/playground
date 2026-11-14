# Find and use skills

A skill gives the agent instructions for a task. It does not grant extra tools
or permission to change files.

## Find a skill in DSH

With Reforger enabled:

1. Open **Skills** in the right sidebar.
2. Search by name or description.
3. Use **All**, **User**, **This workspace**, or **Bundled** to filter results.
4. Click a skill name to read the full description and path, when available.

The panel lists skills the user can invoke in the current session. It may omit
skills available only to the model. It has no skill on/off or author controls.
Scope badges can be wrong; see [Reforger's limits](../../reforger/README.md#known-limits).

## Give the agent a clear task

Name a skill available in the session, then state:

- The task or problem.
- The exact target and relevant evidence.
- What the agent may change.
- How to check the result.

For example:

```text
Use the available debugging skill to investigate this CI failure.
Compare the failing test with the passing run. Do not edit files yet.
Keep error codes, but do not print secrets.
```

Ask for diagnosis first when the cause is unknown. If the agent cannot reach
the target, ask what evidence it needs rather than a guessed fix.

## Check the result

A syntax check does not prove that a repair worked. Repeat the original failing
task and inspect its result. Loading a skill does not run its checks by itself.

See the [project skill list](../reference/skills-inventory.md#project-skills)
for task suggestions and [Skill development](../workflows/skill-development.md)
to add or improve a skill.
