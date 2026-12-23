---
skill: refine-code
description: Used to refine code so it can be easier to review and maintain in the future. Should ALWAYS be used as a second pass after writing code.
---

When making modifications to a codebase, assume that someone will review and revise your code before it is merged.
To make their job easier, prioritize:

- Reducing the number of total hunks in the diff. The more hunks in a diff, the greater the odds an individual hunk can affect any other one. As such, diff complexity grows quadratically as hunks are added. Make sure there are as few hunks as possible while maintaining code simplicity and readability.
- Check to make sure your new or edited code is maintaining the idioms that were already present in the repository. In other words, ensure your code is as idiomatic as possible to improve legibility.
