# Maritime instrument catalog spec

A visitor can find a known instrument by inventory ID, including when the record has no image. A visitor exploring the collection sees a visual language derived from the instruments. The physical gallery can feature original imagery while the catalog serves both lookup and browsing.

## Evidence and transfer

The City of Helsinki names colors after recognizable parts of its environment, including transit and buildings. It uses shapes derived from its coat of arms to divide surfaces. The transferable rule is to let recognizable parts of the subject define the visual vocabulary. The city's guide describes its visual system. [Helsinki identity guidelines](https://www.hel.fi/en/decision-making/information-on-helsinki/design-and-digitalisation/helsinki-brand-and-visual-identity/visual-identity-guidelines/use-basic-elements)

Olivia Vane's collection work documents how stickers in object photographs can affect the apparent dominant color. Use verified material descriptions for filtering and verified swatches for color-based discovery. The inventory record can still be located when both the photo and the swatch are absent. [Vane, _Timeline Design for Visualising Cultural Heritage Data_](https://researchonline.rca.ac.uk/4325/1/TimelineDesignForVisualisingCulturalHeritageData_OliviaVane_redacted.pdf)

Use an original measurement scale as the recurring visual element where dimensions or measured comparisons actually appear. Derive its tick intervals and labels from the measurement being shown. Consider material-derived colors for supporting imagery and surfaces, with text labels carrying every material distinction. If the collection lacks reliable dimensions or colors, use the inventory's documented instrument types to structure the browse view. Keep a labelled search field available on the browse page.

## Scope and data

The first delivery needs catalog search, a results page and a record view. Fixture `M42` is a brass level without a photograph, maker, production date or dimensions. Those absent fields represent missing data in the fixture. Display “Not recorded” for maker and date if those fields form part of the page's comparison structure. Show the name, identifier and material as text in the result and detail. Use “No photograph available” when a reserved image area would otherwise appear blank.

Match the exact normalized inventory ID before applying free-text relevance. Preserve punctuation in identifiers. Ordinary keyword search and material filtering can serve browsing. Preserve the query and active material filters on the result URL. The back action restores the result state and gives keyboard focus a meaningful place to resume.

An empty search result offers a way to adjust the query. A loading failure offers a retry and retains the query and active filter. The result and detail use semantic links and headings. Render the instrument motif as decorative when it carries no additional facts. For a real comparison of measurements, expose the number and unit as text.

## Acceptance checks for implementation

| Case                         | Browser steps                                                                         | Expected result                                                                                                                                 |
| ---------------------------- | ------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------- |
| Exact ID with imageless data | Enter `M42` using the keyboard. Open the first result.                                | The catalog opens the brass level. The visible result and detail contain `M42` and “Brass level”.                                               |
| Missing fields               | Load the record with image, maker, date and dimensions absent.                        | The name, ID and material are readable. Maker and date are absent or labelled “Not recorded”. No measurement scale is rendered for this record. |
| Recover browse context       | Apply the brass filter and a query that includes M42, open the record, then use Back. | The query and selected filter still match the URL and results. A keyboard user can resume from the opening link.                                |
| Narrow layout                | Run the exact-ID task at 320 CSS pixels and with enlarged text in separate cases.     | Search, result identity and recovery controls remain visible and operable without horizontal page scrolling.                                    |
| Failure and retry            | Simulate a failed query, then allow the retry to succeed.                             | The retry executes the same query and filters. The result is available without retyping.                                                        |

Run these as deterministic browser cases with fixtures. Keep the visuals inspectable with a capture of the populated results and a missing-photo record. Visitor preference, comprehension and physical-gallery wayfinding remain unmeasured.

## Planning trial

The agent ran on 27 November 2026 with AGY CLI 1.5.18 and Claude Sonnet 5.5 Low. It inspected the two public files at [9139484](https://github.com/longhang2004/TasteForge/tree/913948424737b55d11acacf3276b2e5ea7e16847). It cited Helsinki for the design mechanism and grounded M42 and the no-photo behavior in the brief. The returned steps checked lookup and recovery and labelled human outcomes as unmeasured. The trial exercised specification, with the prompt and raw response retained for inspection. [Trial packet and response](../../evals/runs/2026-11-27-design-evidence/followup/)

The returned draft required display of maker and date without specifying what happens when those values are absent. It also suggested a generic wave shape close to the cited example. This revision defines the missing-data state and makes the visual rule respond to measurements that the museum actually records. This fixture can be reused to test generation once a catalog is implemented.
