---
name: format-review
description: Describes how to format a code review.
---

When producing a review of code, format it loosely in the following template:

```markdown

Verdict: __{Your overall verdict. Is it good to go?}__

## Checks

### Added

{A table of the labels for all unit and integration checks added}

### Edited

{A table of the labels for all unit and integration checks edited}

### Removed

{A table of the labels for all unit and integration checks removed}

### Should be Added

{A table of the labels for all unit and integration checks you believe should be added, even if they fail}

## Proposals for Simplification

{A bulleted list of ways the code should be simplified. If it is acceptable already, say so.}

```

In the "Checks" section, feel free to add more information if you don't think the labels describe the check well enough.
Offer to make an edit to the check's label in the code to improve legibility.
Include whether each check passed.
If you think tests should be added, add them in a local copy of the code and run them. Include the results in the table. You do not need approval to run these propective tests.
