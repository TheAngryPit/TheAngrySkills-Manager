# 1. Develop the core in this public repository

Date: 2026-12-03
Status: accepted

## Context

TheAngrySkills started in a private repository. On 3 December 2026 its free core (the CLI, the local gateway and vault, the per-prompt hint, the host installers and the OpenClaw plugin) was published here under the MIT licence, as a fresh history built from an allow-list of reviewed files.

Keeping two copies of the same code, one private and one public, means copying every change by hand and carrying outside pull requests back. The copies drift.

## Decision

This repository is where the core is developed from now on. Every change to it, including the maintainer's, lands here through a pull request.

- Outside contributors open issues and pull requests here. Each pull request needs the code owner's approval and a green `Can this merge?` check before it merges, and CI on an outside contributor's pull request runs only after the maintainer approves the run.
- The maintainer may merge his own pull requests without a second reviewer, because GitHub never lets an author approve their own pull request and the project has one maintainer.
- Material that is not part of the free core stays outside this repository: raw benchmark runs, planning notes and internal tooling.

## Consequences

- Contributors and the maintainer work against the same history.
- Anything added here is public at once, so private data, real credentials and internal identifiers must never enter a commit. The CI checks and review are the guard, not a later export.
- When a second maintainer joins, the bypass for the maintainer's own pull requests is revisited.
