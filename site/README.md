# TasteForge product landing

Serve the repository root and open [the landing](http://localhost:4181/site/).

```sh
python3 -m http.server 4181 --bind 127.0.0.1
```

The opening pairs the product pitch with a working design review surface. Switch tasks to see how the maintained studies prioritize a decision. Use **Open demo** for the task-adapted layout or **Conventional layout** for the paired version. Each pair uses a shared fictional fixture. The sequence below the examples connects those layout decisions to the skill workflow, the catalog and the CLI audit scope.

The visual direction uses heavyweight Archivo, an ink and cobalt palette, and a proof frame that gives the study screenshots room to carry their own visual identities. Screenshots come from [TasteForge's composition studies](../examples/composition-studies/README.md). The [acceptance record](../examples/composition-studies/acceptance.json) documents their scope. Archivo is bundled under the [SIL Open Font License](../examples/composition-library/fonts/archivo/OFL.txt) with [source metadata](../examples/composition-library/fonts/specimens.json). The mark and UI are original CSS and HTML.

## Verification

With the server running and the [maintained Playwright tools](../examples/inventory-workbench/tools/package.json) installed, run this from the repository root.

```sh
node site/check.mjs
```

Set `TASTEFORGE_SITE_URL` for a different loopback origin. The checks save screenshots and a JSON report to `.tmp/site-check` by default. Pass an output directory as the first argument to preserve another run. Browser checks cover task switching, links, keyboard focus, responsive overflow, clipboard behavior and axe rules. See the [captured review evidence](evidence/README.md).
