# 22 — Paired brief and host evaluation

Freeze the [brief pairs](../../../../evals/contextual-compositions/cases.json) before implementing selection. Each of ten pairs supplies two opposing goals in both English and Vietnamese. Each pair holds industry, audience, task and constraints constant. Use seeds 1 through 20, one requested direction, and the normal core entry point. The forty localized briefs yield 800 first choices and 400 paired comparisons per version.

## Measurements and acceptance

- Count the top composition ID that matches each authored expectation. Count missing choices as misses. Require a higher overall count in the candidate, and report each language separately.
- Count identical top choices within each contrasting pair and equivalent choices across translations. Reduce collisions while preserving meaningful recovery for unknown prompts. Report the spread of selected IDs. Avoid treating differentiation alone as success.
- Inspect at least one full multi-result request for absent-media exclusions, test a fixed-constraint conflict, and retain a neutral prompt test. Repeat after reordering the input cards.
- Repeat relevant Playwright checks for the gallery and linked interaction examples. An input match establishes a retrieval result. Preference, visual originality and user task completion each need separate evidence.

## Cross-host follow-up

Give AGY, Codex and OpenCode the same public material, task, allowed tools, model constraints when available and completion boundary. A sound archive needs lookup of B42 with no cover images, comparison of 03:10 and 12:05, and retention of a filter after returning. Score those three observable decisions in the plan, the origin of each requirement and any unsupported claims. If an agent runs an interface, retain the script and rendered observations separately. Record provider failures, unknown usage and differences in host configuration. Avoid inferring speed or quality rankings from one response.

Run offline selection checks by default. Use the bounded host comparison when a workflow or delivery change warrants it. Published preference data and specific user complaints inform the cases. Recruiting participants is outside this pass.
