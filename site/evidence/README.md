# Landing review

The [accepted Chromium run](pass-05/report.json) on December 3, 2026 checked all four gallery states at 320, 390 and 1440 CSS px. axe returned zero violations and zero incomplete rules in those states. All eight demo routes opened on their expected study. The skip link, keyboard selection, start link, clipboard success, denied-clipboard recovery and gallery with JavaScript disabled passed. The browser run took 24.51 seconds.

- [Desktop full page](pass-05/entry-1440.png)
- [Mobile entry, 390 px](pass-05/entry-390.png)
- [Mobile entry, 320 px](pass-05/entry-320.png)
- [Mobile after the first arrow key](pass-05/switch-focus-390.png) with focus on Commerce at scrollY 107

[Impeccable detector output](pass-05/impeccable.json) records four padding heuristics. The selector and frame edges meet by design. The method content uses side gutters, and the terminal uses inset padding. The screenshots show the rendered spacing. Paths in the detector output were made repository-relative.

Earlier runs are retained here. [Run 1](pass-01/report.json) compared visually transformed uppercase branding against fixture casing. [Run 2](pass-02/report.json) corrected that assertion. [Run 3](pass-03/report.json) exposed an axe review item on the terminal and the four-across selector was crowded in [the 320 px capture](pass-03/entry-320.png). [Run 4](pass-04/report.json) verified the named terminal section and two-column selector before the final palette and heading tracking adjustment.

The four example captures come from a separate [composition-studies acceptance run](../../examples/composition-studies/acceptance.json). The landing review covers the entry experience and demo handoff. Human usability and comparative distinctiveness have not been evaluated for this landing.

## Public deployment

The [production run](production-vercel/report.json) passed the same 12 Chromium gallery states and all eight demo routes at [the Vercel production URL](https://tasteforge-eight.vercel.app/). The run took 25.4 seconds. The production entry returned HTTP 200 and matched the packaged HTML byte for byte. Both JavaScript modules served with a JavaScript content type, and an unknown route returned HTTP 404.
