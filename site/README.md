# TasteForge product landing

The [public landing](https://tasteforge-eight.vercel.app/) is deployed on Vercel.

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

Set `TASTEFORGE_SITE_URL` for a different origin and `TASTEFORGE_SITE_PATH` for a different entry path. The checks save screenshots and a JSON report to `.tmp/site-check` by default. Pass an output directory as the first argument to preserve another run. Browser checks cover task switching, links, keyboard focus, responsive overflow, clipboard behavior and axe rules. See the [captured review evidence](evidence/README.md).

## Build the public package

From the repo root, run the builder with a new output directory and a revision that is available on GitHub.

```sh
python3 site/build.py .tmp/tasteforge-public --revision "$(git rev-parse HEAD)"
```

Upload the output directory as a static site. The builder puts the landing at `/` and preserves the demo paths. It copies the styles, font and license, study fixtures, and selected screenshots. Documentation and full study evidence link to GitHub at the specified revision. Use `TASTEFORGE_SITE_URL=https://tasteforge-eight.vercel.app TASTEFORGE_SITE_PATH=/ node site/check.mjs` to check the public landing.
