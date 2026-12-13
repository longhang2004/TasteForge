# Sound archive planning exercise

The [packet](packet.md) quotes the public skill at `2c0e624dc1cc47756d4c8208f461e3b5db997e2a`. Its SHA-256 is `a6c9f1edf586b6c5e2d72fd5f65eb8a17ef88f1da257ef5262fce473a91349e6`. The synthetic brief asks for a short proposal without tool use. The following observations concern the written plans only.

| Decision | [AGY](agy.md) | [Codex](codex.md) |
| --- | --- | --- |
| Find B42 without photography | ID search in a table with no cover slots | Linked ID and focus within the current results |
| Compare 03:10 and 12:05 | Partial. Aligns durations, but filtering to B42 could hide the second value. | Preserves both rows and checks them at two widths. Assumes both belong to one filtered set. |
| Return to the previous filter | Stores filter in the URL and checks Back. Focus restoration unverified. | Proposes URL state, Back, focus and scroll checks. |
| Evidence limits | Identifies excerpts A and B. Title and tag fields are proposals without source data. | Quotes A and B. Distinguishes the test fixture and unverified behavior. |

Separate finding one ID from reducing the result set when the next step requires comparison. This is now a worked example in [art direction](../../../skills/tasteforge/references/art-direction.md).

## Execution boundaries

- AGY CLI 1.5.30 completed with requested model `gemini-4-hydrogen-low` in 12.927 seconds and reported 20,429 tokens. Earlier attempts hit an unsupported effort flag on 1.5.18 and a rejected legacy model name on 1.5.30.
- A fresh Codex subagent received the same inline packet. Native WSL Codex CLI 0.163.0 had no confirmed local file authentication. No CLI model invocation was made. Comparable usage and timing are unknown.
- OpenCode 1.19.3 requested `opencode/deepseek-v4.1-flash-free` in an isolated profile without credentials. The provider reported “Free usage limit reached”. The process timed out after 85 seconds with exit 124 and no model response. There was no paid retry.

The configurations differ. No product was built for this exercise, and there is no three-host ranking or user preference result.
