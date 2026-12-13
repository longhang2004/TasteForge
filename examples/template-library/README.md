# Runnable template library

The library has six sample families and ten runnable routes. Four families link to the maintained conventional/adapted pairs. Form and review uses the corrected ShiftPress slice from the frozen pilot. After the Fold fills the first marketing example with a short, fictional exhibition page.

From the repository root in Bash:

```bash
python3 -m http.server 4173 --bind 127.0.0.1
# http://127.0.0.1:4173/examples/template-library/
```

Open the [gallery](index.html), jump to a task family and use the launch link. An adaptation disclosure links to the [design recipe](DESIGN.md), a 390 px capture and the acceptance record. The recipe connects anatomy and responsive order to content, type, palette, density, media, fit, tradeoffs and sources. Existing captures keep their original framing, scroll and focus. On a narrow gallery screen, the preview scales to fit, while the 390 px link shows the example's actual narrow layout.

The gallery is a static reference layer beside `catalog` and `inspire`. The recipes are suitable starting points for a human or agent. The original local study and pilot reports retain their test scopes and claim limits.

The [browser recipes](recipes.html) give each family a linkable section with the design choice, check and source. The [full Markdown notes](DESIGN.md) include the detailed source and rights record.

## Browser checks

The verifier uses the existing Playwright and axe installation under `examples/inventory-workbench/tools`. With the server command above running:

```bash
mkdir -p .tmp
node examples/template-library/check.mjs http://127.0.0.1:4173 .tmp/template-library-check
```

Use a fresh output directory for each attempt. The verifier exercises all ten demo links, six sets of capture/recipe/evidence links, keyboard navigation/disclosure on the gallery and programme/visit paths on the landing page. It checks 320/390/1440 viewports, focus, overflow, local asset delivery and axe on the new surfaces. Interaction checks for reused demos are in the linked original acceptance records.

The [first run](evidence/pass-01/report.json) reached the composition study shells but checked the brand text before the fixture fetch completed. Eight entry checks failed on that timing assumption. The [second run](evidence/pass-02/report.json) waited for the rendered names but its text locator missed the landing title split by a line break. The [third run](evidence/pass-03/report.json) timed out on the eight study pages after switching the wait to a browser function. The final checker keeps the working locator for the studies and reads the landing heading with its line break normalized. The landing illustration also gets a maximum height so the caption and programme sit closer to the first wide viewport.

The [Impeccable scan](evidence/impeccable.json) identifies a familiar typeface and warm palettes. Fraunces' print character suits the fictional exhibition, and the warm grounds support the paper examples. The scan also flags programme/row padding. The visible programme content is inset by its inner shell, and each event has 16 px block padding. The viewport captures retain that spacing and actual keyboard focus.

The [original gallery report](evidence/pass-04/report.json) records 41 passing checks, 12 natural viewport captures, nine axe scans with zero violations or incomplete findings, and zero page errors or external requests. The final browser pass took 30.589 seconds. The landing thumbnails in the gallery use the second pass, whose landing source has the same hashes. Ten reused captures match their historical manifests and the proofdesk source matches its acceptance record. The original task studies supply deeper behavior evidence. This increment measures link and browser behavior in the checked states. Human preference, usability across products and total development cost remain unknown.
