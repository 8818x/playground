# History

Decisions and removals, newest first. The main docs state the current setup
only; this folder keeps what happened and why.

## 2026-11-14 — Two local DSH bundles added

Playground now contains `@playground/eli5` 1.0.0 and `@playground/reforger`
1.2.0 as separate plugins. ELI5 moved from `@local/plugin-eli5`; it adds the
plain-talk prompt. Reforger adds MCP and external-plugin controls in Settings,
and a searchable Skills sidebar. A mistaken rename of Reforger to ELI5 was
reversed; the two package identities must remain separate.

The repo stays public. Both package manifests use `private: true` to prevent
npm publication. Local profile configuration, secrets, backups, and experiments
are excluded from this upload. Reforger uses owner-supplied PNG artwork; its
original authorship and redistribution license have not been established.

Known implementation limits are documented rather than presented as solved:
heuristic skill scope and external-plugin detection, and optimistic plugin
switch display after request failures. Static checks are not a live UI test.

## 2026-11-03 — Project skill bundle removed

The six project-scope skills and `scripts/check-docs.sh` were removed locally
from the working tree. Their deletion is not committed in the DSH plugin
upload, so Git and fresh clones still contain them. The
[current inventory](../reference/skills-inventory.md) distinguishes this local
state from the repository contents; no runtime revalidation is claimed.

Why: this follows the user-scope `AGENTS.md` guidance to keep only what is
needed and prefer deletion over addition. That file sets the general principle;
it does not give a separate rationale for each removed skill.

## 2026-10-31 — Shared store deduplicated to one copy per skill

`~/.agents/skills/` held 72 entries. 58 of them duplicated skills shipped by
installed plugins: the whole pstack set (56), `babysit` (claude-mem) and
`karpathy-guidelines` (andrej-karpathy-skills). They were deleted, leaving the
15 plugin-less skills.

Why: both Claude Code and Codex load every plugin skill description into
session context, so an extra unnamespaced copy doubled the cost and drifted
(26 copies had already diverged from their plugin versions). Plugins became
the single source for the removed names.

Consequence: harnesses without a plugin system, such as QwenWork, read
`~/.agents/skills/` directly and lost access to the removed names. The safe
link maintenance guidance in
[Skill layout](../architecture/skill-layout.md#safe-link-maintenance) grew
from this change.

## 2026-10-31 — Codex `skill-creator` copy removed

`~/.codex/skills/skill-creator/` duplicated the shared store's copy. Why:
Codex reads `~/.agents/skills/` directly, so the second copy could drift while
shadowing the store's.

## 2026-10-29 — `task-observer` junction removed

The junction in `~/.claude/skills/` pointed at a store folder that no longer
existed. Why: broken link, and the skill itself was already gone, so there was
nothing to restore.

## Earlier — ECC removed from the setup

ECC overlapped the installed plugins. Why: overlapping skills exhausted the
context budget, and ECC's hooks added work to routine sessions. The lesson
kept in the main docs: prefer selected tools over stacking bundles with
duplicate responsibilities.
