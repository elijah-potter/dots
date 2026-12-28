---
skill: pr-triage
description: Used when triaging PRs on a repository.
---

When triaging PRs on a repository, use this layout to simplify readibility for the user.

Neither list should:
- Include draft PRs.

The first list should contain only 'slam dunks'.
These are PRs that are very easy to review and require very little followup.
This list should contain 10 items.

The second list should contain the highest impact PRs available.
They may take some time to review, but either add significant functionality or eliminate long-standing high-impact bugs.
This list should contain 3 items.

Provide:

- The module(s) affected by the PR (including exact file paths). 
- Whether the checks for that PR passed.
- Whether the PR will close any issues.
- The PR's URL

Prioritize PRs that will close many issues and prioritize PRs for which the user's attention has been specifically requested.

The goal here is to sample from the Pareto frontier of PRs that take time to review but also have the highest impact.
Please use judgment to identify PRs that (for the given amount of effort needed to review) return the highest end-impact for the user.

The third list should contain the PRs that are most eligible to be closed without being merged.
They may violate our agent policy (AGENT_POLICY.md), or they may be duplicates of another PR, for example.
This list should contain 5 items.

If more items are requested (i.e. if the user says "more"), produce lists of similar sizes with fresh items.
