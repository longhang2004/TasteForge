**Proposal.** Use a two-column catalog with linked recording IDs on the left and right-aligned durations in tabular numerals on the right. Keep both columns visible on narrow screens. With no cover images, the typography carries the comparison.

Separate **Find ID** from filtering. Finding B42 moves focus to its link while keeping neighboring recordings available for comparison. The tradeoff is that a match may sit deep in the list. Opening a recording should preserve the filter in the catalog URL. Back should restore the list position and focus.

**Acceptance check.** At the minimum supported width and a representative wide width, apply a filter containing B42 and both sample durations. Using the keyboard, find B42, compare 03:10 and 12:05 without horizontal scrolling, open B42, then go Back. Verify the same filter, scroll position and focused link.

**Evidence.** I inspected only the supplied excerpts. [B] says “compare aligned attributes” and [A] says “Preserve values/context through edit, failure and recovery when implemented.” The shared filter is a test fixture assumption. Layout, focus and history behavior remain unverified.
