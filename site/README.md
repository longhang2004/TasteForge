# TasteForge product landing

The [Vercel production site](https://tasteforge-eight.vercel.app/) serves the previous landing. The comparison revision in this branch is available for local review.

Serve the repository root and open [the landing](http://localhost:4181/site/).

```sh
python3 -m http.server 4181 --bind 127.0.0.1
```

Switch tasks to compare two captures from the same fictional fixture and decision state. Each caption describes the layout choice and opens that implementation. On narrow screens the captures act as thumbnails, and the two layout links remain adjacent. The tradeoff below the pair identifies what each arrangement gives the visitor.

The landing uses an editorial spread to show the two compositions at the same scale. The original screenshots come from [TasteForge's composition studies](../examples/composition-studies/README.md) and retain their natural scroll and focus. Newsreader is bundled under the [SIL Open Font License](../examples/composition-library/fonts/newsreader/OFL.txt) with [source metadata](../examples/composition-library/fonts/specimens.json). See [the design and review record](evidence/reference-rework/README.md) for provenance, the before/after and the checks.

## Verification

With the server running and the [maintained Playwright tools](../examples/inventory-workbench/tools/package.json) installed, run this from the repository root.

```sh
node site/check.mjs
```

Set `TASTEFORGE_SITE_URL` for a different origin and `TASTEFORGE_SITE_PATH` for a different entry path. The checks save screenshots and a JSON report to `.tmp/site-check` by default. Pass an output directory as the first argument to preserve another run. Browser checks cover task switching, links, keyboard focus, responsive overflow, clipboard behavior and axe rules. See the [captured review evidence](evidence/README.md).

## Build the public package

From the repo root, run the builder with a new output directory and a revision that is available on GitHub.

```sh
python3 site/build.py .tmp/tasteforge-public --revision "$(git rev-parse HEAD)"
```

Upload the output directory as a static site. The builder puts the landing at `/` and preserves the demo paths. It copies the styles, font and license, study fixtures, and selected screenshots. Documentation and full study evidence link to GitHub at the specified revision. Use `TASTEFORGE_SITE_URL=https://tasteforge-eight.vercel.app TASTEFORGE_SITE_PATH=/ node site/check.mjs` to check the public landing.
