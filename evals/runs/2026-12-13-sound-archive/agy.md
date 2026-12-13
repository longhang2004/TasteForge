**Structure & Transfer**
Because the archive has no cover images, use an index-first specimen table (ID, title, tabular-numeral duration `MM:SS`, tags) rather than empty image-card placeholders (**[B]** *art-direction.md*: choose a visual thesis the content can carry; compare aligned attributes). Place a persistent filter bar (ID search + duration/tag filters) above the list, synced to URL query parameters so opening recording `B42` and returning restores the active filter (**[A]** *SKILL.md*: preserve values/context).

**Tradeoff**
Dense tabular rows make ID lookup (`B42`) and duration comparison (`03:10` vs. `12:05`) immediate, but require stacking into key-value rows at narrow widths to avoid horizontal overflow (**[A]** *Responsive access*).

**Acceptance Check**
At minimum supported width and wide desktop: filter for `B42`, verify `B42` and durations `03:10` / `12:05` are readable without clipping, open `B42`, navigate Back, and confirm the `B42` filter remains applied.

**Evidence Scope**
- *Inspected:* Inline excerpts **[A]**, **[B]**, **[C]** (docs-only).
- *Assumptions / Unverified:* URL-param persistence, keyboard focus restoration, and live catalog performance are unimplemented and untested.
