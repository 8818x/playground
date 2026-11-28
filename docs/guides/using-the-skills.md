# Find and use skills

A skill gives the agent instructions for a task. It does not grant extra tools
or permission to change files.

## See what is available

1. Open the agent's skill menu, or ask it which skills it can load.
2. Search by name or description there.
3. Ask the agent to explain a skill before you rely on it.

The list can differ between sessions. Skills available only to the model may
not appear in the menu.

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

See the [skill list](../reference/skills-inventory.md) for what is installed and
[Skill development](../workflows/skill-development.md) to add or improve one.
