# Contextual compositions implementation plan

**Goal** — Select a defensible layout from a real brief and preserve usable explanations across the CLI, skill and gallery.

**Architecture** — The existing knowledge cards supply the design rules. A bounded bilingual matcher feeds the seeded composition choice. The style catalog, brief schema and generator stay compatible. The stack uses TypeScript, Zod, Vitest and the existing Playwright tools.

**Scope** — [Specs 18–22](../specs/2026-12-13-design-decisions/18-contextual-compositions.md). Keep runtime offline on Node 20.19 and later. Check old cards, absent media, negated cues, constrained pools and disagreeing prompts. Retain the actual evidence for unmet checks.

- [x] Freeze the paired fixtures and run `node evals/contextual-compositions/run.mjs` against the built baseline. Retain per-brief distributions.
- [x] Write regression cases in `tests/compositions.test.ts`. Add the record register and optional signals to the composition schema and data. Verify old cards remain valid.
- [x] Adjust `inspire` in the core reference module. Expose reasons and a usable art direction in CLI text and JSON. Check fixed constraints, deterministic order, English and Vietnamese.
- [x] Recheck the gallery, keyboard workflow, typography and evaluation fixtures. Run workspace checks, packaging and the identical paired comparison. Report the scope of the results and the remaining uncertainties.
