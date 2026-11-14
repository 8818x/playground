<div align="center">

# Using skills

*Check what is available, then brief the agent around the task*

[Repository](../../README.md) · [Skill layout](../architecture/skill-layout.md) · [Skill development](../workflows/skill-development.md)

</div>

The new plugin folders ship two DSH bundles, not an additional skill pack.
Git also retains legacy project skills; see the inventory for their local state.
With Reforger
enabled, open the right-sidebar Skills tab to see the current session's
user-invocable catalog. Search names or descriptions, filter All / User /
This workspace / Bundled, and click a name for the full description and any
available path. There are no skill enable/disable or author controls.

Badges use path heuristics and can be wrong; see the
[Reforger README](../../reforger/README.md). The agent's full skill catalog may
also contain model-only skills that this panel does not show. Other hosts have
their own discovery rules; older observations in the
[inventory](../reference/skills-inventory.md) remain explicitly dated.

## Brief the agent

When a relevant skill is available, name it and provide the task context:
symptom and impact, exact target, onset and timezone, recent changes, existing
evidence, and allowed interventions. Start with diagnosis when the cause is
unknown. Without target access, ask for a collection plan and supported
hypotheses rather than invented results. Preserve error codes while redacting
secrets and personal data.

Example:

```text
Use the relevant debugging skill available in this session. This test fails only in CI;
trace the first boundary where the inputs differ. Do not print secrets.
```

## Limits

Syntax checks and simulated responses assess instructions. They do not prove a
repair works, a remote host is healthy, or a diagnosis is correct. Incident
closure needs target evidence and the original user-visible check.

Skills use only the tools and authority available in the current session. They
do not install diagnostics or repair a machine merely by being loaded. If
project skills are added to this checkout, their intended discovery layout is
described in [Skill layout](../architecture/skill-layout.md).
