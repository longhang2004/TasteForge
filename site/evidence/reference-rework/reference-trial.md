# Independent reference-selection exercise

The evaluator received the edited skill and the request below in an isolated conversation. It received no baseline score or desired source selection. The evaluator produced a design note without implementing a UI. Model token usage was unavailable.

> Plan a responsive tool return queue for our volunteer-run repair library. It shows reservations and due status. Volunteers need to filter to overdue returns, open a reservation, record returned or damaged with a note, and resume the same queue with the chosen filter. Keep controls familiar. Compare the reference I like, the [Linear design writeup](https://github.com/VoltAgent/awesome-design-md/blob/fcc70284932276d085f01ef9f83edde90b1258cb/design-md/linear.app/DESIGN.md), with other evidence you need. Give a compact UX and art-direction note with enough to build and test next.

## Evaluator response

### Tool return queue

Give volunteers one queue with a **Due status** selector for **All open** and **Overdue**. Put the earliest due reservations first. Each row pairs a linked tool name and reservation ID with the due date and a plain-text status such as **Overdue · 3 days**. Repeat that identity and due information above the form so the volunteer can verify the tool before saving.

- **Wide screens** keep the filtered queue visible beside the selected reservation. **Narrow screens** stack each row’s details and open the reservation in a full-width view with a **Back to returns** link.
- Use a native radio group for **Returned** and **Damaged**, a labeled **Return note** field, and one **Save return** button. Keep the outcome and note on a failed save and show how to retry. After a confirmed save, announce the outcome and update the queue.
- Put the filter in the URL and preserve the list position. Back restores focus to the opened row. If saving removes it from the queue, focus the next remaining row or the queue heading. When the last overdue item clears, show **No overdue returns** and a **Show all open returns** action.

Working assumptions are that a note is required for either outcome and **Damaged** means the tool was physically received and closes the return. Use the library’s existing due-date rule.

### Art direction and evidence

Use a light neutral canvas, one legible sans-serif, and subtle rules between records. Align dates across wide rows and keep each tool’s date and status together on narrow screens. Reserve the accent for the primary action and focus. Give the word **Overdue** enough weight to scan without color.

- The supplied writeup’s component and responsive sections describe a dark marketing site with quiet dividers and concentrated emphasis. Linear’s March 12, 2026 app refresh shows a related choice in its before-and-after border comparison. The updated frame uses fewer, softer divisions. For the queue, one rule per record gives due dates a clear reading line without giving every field its own box. [Pinned Linear writeup](https://github.com/VoltAgent/awesome-design-md/blob/fcc70284932276d085f01ef9f83edde90b1258cb/design-md/linear.app/DESIGN.md), [Linear’s app refresh](https://linear.app/now/behind-the-latest-design-refresh)
- PatternFly’s responsive guidance specifies side-by-side list and detail on wide screens. Its mobile example shows detail occupying the list area with an obvious way back. That supports the layout choice. Filter and focus restoration are requirements for this queue. [PatternFly primary-detail guidance](https://www.patternfly.org/patterns/primary-detail/design-guidelines/#responsive-behavior)

### Acceptance checks

Use 320 px and 1280 px as initial test widths. At each width, filter to **Overdue**, open a reservation with a long tool name, save each outcome with a note, and verify that the same filter and a useful focus position remain. Repeat with Back, a failed save, and the last overdue row. Check keyboard order, visible focus, screen-reader announcements, and status readability without color. The reference inspection covered published text and static frames. These checks apply to the built queue.

## Maintainer assessment

The evaluator used the supplied source for a visual observation, corroborated it with Linear's primary source, and cited separate documentation for the narrow detail relationship. It scoped the actual evidence to text and static frames. The evidence request did not exercise runtime behavior. The plan surfaces two workflow assumptions that should be settled against library policy before implementation. The design still uses a familiar queue and a neutral palette. This exercise demonstrates an evidence decision, with no matched baseline or human outcome.
