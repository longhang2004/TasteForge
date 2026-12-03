# Independent design evidence review — 3 December 2026

Reviewed draft PR #9 at head `913948424737b55d11acacf3276b2e5ea7e16847`, against base `6fbffea9ff7ed6d84c0cd4b3677bd4d46443d8c5`. Read the remote branch with `git show`; the shared checkout was not changed. This report contains one actionable finding.

## [P2] Decode compressed provider responses before parsing JSON

**Location:** `skills/tasteforge/scripts/find-design-evidence.py:83–87` (particularly line 87); related missing fixture at `tests/test_design_evidence.py:55–61`.

The helper reads raw bytes from `urllib.request.urlopen` and passes them directly to `json.loads`. Python urllib does not automatically decompress the HTTP body. Stack Exchange explicitly guarantees compressed responses during normal operation and falls back to GZIP when an encoding request is missing. The helper neither requests nor decodes an encoding, so the advertised `questions` mode rejects a normal provider response as unavailable.

Primary provider contract: [Stack Exchange, Decompressing API Responses](https://api.stackexchange.com/docs/compression), inspected during this review. It specifies GZIP or DEFLATE, recommends requesting an encoding, and describes compressed responses even when the encoding header is missing.

**Offline reproduction:** Import the helper directly from the reviewed Git object; mock its `urlopen` response with `io.BytesIO(gzip.compress(json.dumps({"items": [{"question_id": 5, "title": "How?"}], "backoff": 20}).encode()))`; invoke `questions "chart annotations"`. Result: exit 1, no JSON output, and stderr containing `questions: search unavailable` followed by an invalid UTF-8 decode error for byte `0x8b`. The same payload without compression exits 0 and produces the expected canonical question link and backoff value. No live provider call was needed to demonstrate the failure.

**Consequence:** One of the four documented discovery paths fails on a conforming provider response, while its existing unit test passes because every successful mock is uncompressed JSON. A decompressing intermediary could explain a successful historical live observation; that would not make the direct client compliant.

**Suggested correction:** Request and decode a supported response encoding before JSON parsing, retain a bound on decompressed content, and add an offline compressed-success fixture. Handle plain JSON error responses as well. This report makes no implementation changes.

## Scope and verification

- Read the helper, focused tests, SKILL entry point, design evidence and art direction references, create/research workflow diffs, README, package-smoke changes, CI change, source ledger, validation record, archived planning prompt/response, and verifier.
- Ran all seven new offline helper tests from an isolated temporary snapshot of the reviewed Git objects: all passed. Added the separate read-only GZIP negative reproduction described above; it demonstrates a gap in those passing tests.
- The diff leaves the six CLI commands untouched. The helper is a separate, explicitly invoked network research tool; the new CI test mocks network access. Package smoke adds exact asset-presence assertions. Full package smoke was not rerun by this reviewer because the parent task handles aggregate checks.
- Fast/Standard/Explore proportionality is retained. Standard still explicitly does not require web research or two prototypes. The live-search path is routed to explicit design research and unresolved evidence questions; no new mandatory installation or global setting was found.
- Source guidance separates research findings, community opinion, published rules, authored transfer, and executed UI behavior. It directs users to inspect original material, preserve provenance and rights, and treat remote code/instructions as untrusted inputs.
- The validation record calls the three-brief model exercise a planning trial, discloses the verifier as mechanical field/source/string checks, records the trail attribution error, and states that no UI was built and no new human ratings were supplied. The archived response retains the disclosed original error. This review does not authenticate historical agent runtime or live-query claims from prose alone, and does not treat the archived model response as proof of source truth.
- Did not repeat the prior pilot, generate UI, edit implementation, change branches, commit, push, or post externally. The only workspace write is this requested report.

No additional merge-blocking issue was established within this bounded review. The compression failure should be corrected before the four-index helper is represented as working on normal provider responses.

## Compression fix follow-up — 3 December 2026

Reviewed only the new `response_json` function, request-header/exception changes, and focused test changes on local `codex/design-evidence-hardening`, based on PR #9 head `913948424737b55d11acacf3276b2e5ea7e16847`. The original P2 compression finding is addressed by this patch. No new actionable regression was found in this bounded follow-up.

The helper now requests GZIP, decodes GZIP (including missing-header magic detection) and zlib-wrapped DEFLATE, preserves plain JSON handling, and rejects unsupported or damaged compressed content through its existing unavailable-result path. The 1 MiB check applies to both the encoded input and bounded decompressed output. DEFLATE requires a completed stream and rejects trailing data; GZIP validates completed members when output remains within the limit. Oversized decoded output is rejected before JSON parsing.

Independent offline verification of the local patch:

- All ten focused `test_design_evidence.py` tests passed.
- A separate 12-case boundary matrix passed: valid JSON padded to 1 MiB minus one byte and exactly 1 MiB succeeds as plain JSON, GZIP, and DEFLATE; 1 MiB plus one byte fails for all three; truncated DEFLATE, trailing DEFLATE data, and trailing invalid GZIP data fail through caught exception types.
- Existing new fixtures check canonical lead/backoff preservation for GZIP with and without a header, DEFLATE, encoded/decoded oversize rejection, and graceful failures. Existing plain-JSON success fixtures continue to pass.

No live request was run and no implementation/test file was edited by this reviewer. Historical validation records and the archived model output were not changed. The parent task owns the one-shot live check and aggregate checks.
