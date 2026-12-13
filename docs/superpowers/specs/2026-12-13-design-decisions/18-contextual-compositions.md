# 18 — Choose a composition for the actual decision

## Problem

Two visitors can arrive at the same museum with opposite needs. One recognizes a piece by sight. Another has an inventory ID and needs to compare measurements across records with no photo. A shared task tag and a seed can currently produce the same recommendation for both. The archive's [M42 brief](../../../research/2026-12-12-maritime-collection-spec.md) supplies a repeatable recovery case.

## Decision contract

1. Apply the existing task, fixed density, complexity, protected-system and direction constraints. An explicit constraint takes priority over a contextual preference.
2. Inspect the requested goal and optional search query for a small, documented set of task signals in English and Vietnamese. Respect word boundaries, normalized accents and nearby negative phrases. The industry, brand and audience can still inform ordinary relevance. An audience name alone cannot establish whether the product has photography.
3. Represent the supported positive and conflicting signals on the original composition cards. A required visual treatment cannot survive an explicit absence of media. A strict row comparison can exclude a grid. Conflicting or unknown preferences need an inspectable fallback. Keep old cards loadable.
4. Where there is a positive match, put the strongest eligible group first. Preserve the existing seeded selection and family balancing within a group. Continue to return alternative eligible cards before repeating. Return null with the reason when the eligible pool is empty.
5. Add a balanced record register for situations where the evidence is mostly textual. Keep a stable identifier, comparison attributes and units, an explicit missing state and a return path. Include positive, negative, narrow and recovery guidance. Link the source observations used to propose it.

## Acceptance

Call the ordinary CLI and the core function. Show the recognized cues and the concrete design consequence in the report. An imageless lookup must retain the ID even when a result lacks dimensions. A visual browse request must still allow image-led discovery. Fixed-seed runs must survive reordering. Include neutral, negated and decomposed Vietnamese prompts and check every requested result for hard exclusions. Record a new selection version and preserve the offline catalog and existing brief format.

Use the [paired evaluation](22-paired-evaluation.md) before and after the change. The first decision covers the composition family. Validating a generated screen involves the rendered task and a separate design review.

## Related decisions

Use the [art direction examples](19-art-direction.md) to turn the relationship into visible choices. The [design system study](20-design-system-research.md) documents the sources and limits of each transfer. The [rendered critique](21-rendered-critique.md) covers typography, repetition and recovery. See the [paired results](../../../../evals/contextual-compositions/README.md) for current coverage.
