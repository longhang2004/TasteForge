# Design evidence discovery — bounded response handling review

Date: 3 December 2026. Scope: the optional public-index helper in draft PR #9, reviewed from `913948424737b55d11acacf3276b2e5ea7e16847`. Earlier composition, copy/state and rendered-evidence deliveries had already merged; their UI generation and reviews were not repeated.

## Defect and correction

Independent review found that successful HTTP bodies went directly from `urllib` bytes to JSON parsing. Valid compressed question results were reported as unavailable. Stack Exchange documents [compressed responses and client decoding](https://api.stackexchange.com/docs/compression), including gzip when the encoding header is missing and possible plain responses from errors or intermediaries. This contract was checked against an offline reproduction; the earlier successful plain fixtures did not cover it.

The helper now requests gzip, handles declared gzip/deflate and missing-header gzip magic, and still accepts ordinary JSON. Both encoded and decoded bodies are limited to 1 MiB. Truncated, unsupported and oversized responses return an unavailable error without producing partial leads. Standard-library decoding adds no dependency, credential or retry. Normal CLI runtime remains offline; discovery remains an explicit research action.

## Verification and evidence

[Retained records](../../evals/runs/2026-12-03-design-evidence-hardening/) include the independent review, initial RED failures, GREEN run, full checks and one-shot live metadata query. The source/test hashes and evidence file hashes are in `manifest.json`.

- The initial 10-test run had six failing subcases for compressed success, decoded limits and unsupported encoding. The fixed run passes all 10 tests, including the original seven contracts.
- Independent follow-up found no new actionable regression. Its separate boundary matrix accepted valid JSON immediately below and exactly at the cap, rejected cap+1, and exercised truncated/trailing data. That matrix is a reviewer observation; the shipped regression tests remain the reproducible automated suite.
- Full build/typecheck/lint/format and 83 Node tests pass in an exact Git-source Linux validation clone with the two changed files overlaid. Both Python suites pass: 10 discovery tests and 22 rendered-evidence tests. Packed offline smoke and skill validation pass.
- The existing three-brief planning-trial verifier passes. Its original attribution error and explicit judgment limits remain unchanged. No frozen historical UI source or review was rewritten.
- One public `questions 'chart annotations'` query exits 0, returns three candidate links and takes 1.359 seconds. The returned pages were not inspected in this check; neither their titles nor successful retrieval establish UX findings. There was no retry.

No UI changed or new matched UI generation occurred. Aesthetic preference, comprehension, human usability and broader host/language coverage remain unmeasured here. The recorded live interval is not end-to-end development cost; parent/reviewer tokens and billing remain unknown. No release, publication or main merge is included.
