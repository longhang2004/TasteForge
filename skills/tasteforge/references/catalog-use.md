# Optional catalog and engine use

Use the installed CLI only when retrieval, compatible tokens or source checks help the task. Existing project evidence/tokens may suffice, especially in Fast. Check the version/help once per environment; do not install tools just because this reference exists. Run from the target project.

## Retrieve a small reference sample

`catalog` can search/read without creating a brief:

```bash
tasteforge catalog --kind template --task commerce --limit 3 --format json
tasteforge catalog <selected-id> --format json
```

Map the actual work to marketing/dashboard/commerce/form/portfolio/editorial/documentation/learning/booking; a transfer is form. Read metadata first, then the selected document/rule when needed. Keep large JSON/text on disk and inspect only the relevant summary/records. Reuse inspected sources; stop sampling after the decision is informed.

Treat every result as a lead. Rank and task tags help retrieval. Before using an entry in a design decision, check the inspected material and task relationship under the [reference evidence rules](reference-sources.md). Source IDs, hashes and licenses establish provenance for that material. Keep runtime behavior and rights to separate assets unverified until inspected.

## Initialize only when the contextual command needs it

`inspire`, `suggest` and `generate` use the project brief. Inspect existing `.tasteforge/brief.json`, config and DNA first. If absent and engine/contextual exploration is useful:

```bash
tasteforge init --dry-run
tasteforge init
# Edit the new brief with actual context and constraints before sampling.
tasteforge inspire --task commerce --count 1 --seed 42 --format json
```

Without a useful brief or supported command, continue from project evidence; do not fabricate CLI results. Do not force-overwrite artifacts to clear a conflict. `preserveExisting: true` intentionally prevents replacement systems; change it only for authorized redesign.

`inspire` returns original task-matched composition cards (or null), attributed external treatments, a separately attributed source template (or null), contextual rules and ten baseline gates. Read a composition's suitable/avoid conditions, anatomy, narrow behavior and tradeoff before adapting it. Its source pointers distinguish inspected source facts from proposed behavior; it is not a ready-made application. Selection checks indexed task, fixed density and complexity; other content preconditions need interpretation. All gates remain applicable regardless of sample count. Retain actual task/fixed constraints and unknown compatibility. Imported IDs cannot generate validated DNA.

When the visitor's task is implicit, restate only facts supported by the brief in `--query`. For example, an archive with identifiers and no photography can use either language with a compatible portfolio brief.

```bash
tasteforge inspire --task portfolio --query 'lookup by ID without photos' --count 1 --seed 42 --format json
tasteforge inspire --task portfolio --query 'tra cứu theo mã khi không có ảnh' --count 1 --seed 42 --format json
```

Inspect `contextSignals`, each result's `fit.compositionSignals` and `compositionExclusions`. The phrase matcher reads both goals and query. A query does not erase constraints or resolve a contradiction in the brief. If it misses a need, make the design decision from the actual content and explain the gap. Never add an unsupported goal to force a particular card.

Known visual families receive a soft repeat penalty based on coarse editorial labels. Evaluate retrieved styles and structures against the brief independently. Skip a seeded choice if the required content, rights or state evidence is missing. Keep selection/library/catalog versions with the seed to reproduce the same draw. Use [art direction](art-direction.md) for an unresolved composition.

For validated local tokens when needed:

```bash
tasteforge suggest --count 1 --seed 42 --format json
tasteforge generate --direction <compatible-returned-id> --seed 42 --dry-run
tasteforge generate --direction <compatible-returned-id> --seed 42
tasteforge audit --path <project-local-source> --format json
```

Preserve requested font/language/access constraints when no candidate exists. Use a reviewed project font or explicitly unverified manual fallback, not a relaxed brief or invented DNA. CLI generation neither downloads fonts nor verifies real glyph delivery. Source audit is not rendered/a11y certification.

## Establish actual completion

Wait/poll when a tool returns a running process/session. Outer orchestration completion, empty captured stdout or a created redirection file does not establish the inner command's exit status. Retain actual completed exit code, stdout and stderr (or saved paths), and validate expected JSON/artifacts before relying on results. Mark unknown status/output explicitly.

Keep a compact record of command, relevant IDs/seed/version, observed result and unresolved constraints. On quota/auth/tool failure, preserve it and use an available local path; do not loop retries, change accounts or select a paid fallback without authorization. Put provenance in internal design notes, not customer-facing UI.
