# How often does the first composition fit the brief?

The [protocol](../../docs/superpowers/specs/2026-12-13-design-decisions/22-paired-evaluation.md) holds task, industry, constraints and seed fixed while changing one visitor goal. Each goal has an authored target composition and two localized prompts. The runner calls `inspire` with one result for each seed from 1 through 20. A miss includes a missing composition. Each collision means two opposing goals received the same first choice for the same language and seed. Translation agreement measures whether the English and Vietnamese requests returned the same ID.

| Fixtures and build                                                              | English hits | Vietnamese hits | Hits overall | Collisions ↓ | Translation agreement |
| ------------------------------------------------------------------------------- | -----------: | --------------: | -----------: | -----------: | --------------------: |
| [40 briefs](cases.json), [baseline](baseline.json)                              |      172/400 |         128/400 |      300/800 |      342/400 |               336/400 |
| Same, [candidate](candidate.json)                                               |      400/400 |         400/400 |      800/800 |        0/400 |               400/400 |
| [24 additional briefs](paraphrases.json), [baseline](paraphrases-baseline.json) |       70/240 |          62/240 |      132/480 |      231/240 |               223/240 |
| Same, [interim matcher](paraphrases-first-pass.json)                            |      110/240 |          97/240 |      207/480 |      183/240 |               196/240 |
| Same, [candidate](paraphrases-candidate.json)                                   |      127/240 |         144/240 |      271/480 |      135/240 |               166/240 |

## What changed and what remains uncertain

The first set was frozen in commit `5aa168a` before implementation. It supplied the cases for developing the rules. A separate agent wrote the second set with the intended tasks and targets but without seeing the matcher. The interim row records the first run on those prompts before review fixes. That intermediate implementation was not separately committed. The final results include changes made after the prompts were available. Use both sets for regression checks. Neither estimates preference among people or performance on unseen traffic.

The baseline uses the engine integrated into `2c0e624`. The candidate changes the card set, selection version including its seed derivation, and the matcher together. The new record register was unavailable to the baseline. A seed is a repeatable draw from the same brief, so the 1,280 draws represent 64 localized briefs.

The second set exposes a cost. Correct choices increased, yet translation agreement fell from 223 to 166 of 240. An identical wrong answer also counts as agreement. Literal cues can fire in one language alone. Inspect the per-goal distributions before expanding the dictionary. A future evaluation should freeze new, unseen paraphrases and count cases where **both** translations pick the intended card.

## Reproduce

From the repository root, use Node 20.19 or later and the locked pnpm dependencies.

```bash
pnpm build
pnpm eval:compositions
node evals/contextual-compositions/run.mjs . cases.json
node evals/contextual-compositions/run.mjs . paraphrases.json
```

The check runs inside `pnpm check`. It compares both snapshots and requires more hits and fewer collisions in each language than the baseline. The last two commands print the full distributions. Substitute the path to a separate built checkout of `2c0e624` for `.` to reproduce the baseline. Keep both baseline files unchanged. For intentional selection changes, review the distribution changes and update the candidate files with the rationale.

See the [gallery checks](../../examples/composition-library/README.md) for browser evidence and the [sound archive exercise](../runs/2026-12-13-sound-archive/README.md) for a planning failure that the ID comparison cannot detect.
