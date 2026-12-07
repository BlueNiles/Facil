# Fácil audit — release candidate 3.06
Date: 2026-12-07. Scope: root production app and development branch, shared backend source, workflows, course data and browser regression tests.

## Baseline and safeguards
- Production redesign: 57c17b4b440e6e483fc90d5bff6eaaada330f6f4709346a86425e135e639d636. Development facil-3.0: 3bc7d1a09bc9e22e713893de2ed7f8282cdf4efa7db43dda9f518c5b27a2fc4d. Application files matched; development log differed. Existing audio CI and Pages deployments passed.
- No audio files, queue data, voice/model, existing learner progress IDs, infrastructure bindings, budget or generation schedule changed. No paid requests made by this audit.
- Live public manifest reported 10,000/10,000 recorded; 9,994 distinct indexed phrases/files; all 9,994 filename strings match the expected hash MP3 pattern. This is metadata validation, not listening to or downloading every R2 object.
- Status: candidate testing; production publication is gated on CI.

## Findings and repairs
| ID / severity | Root cause and affected files | Fix | Verification / deployment |
|---|---|---|---|
| A01 High | Legacy checkout assumed SHA-1 in build-javier and deploy-tutor workflows; repository uses SHA-256 | Exact event-commit checkout as already proven in audio checks; manual production-only execution | Syntax/source inspection; no dispatch to avoid paid actions; candidate |
| A02 High | Recording workflow could trigger generation when its configuration was edited; worker workflow could overwrite live settings on push | Explicit manual dispatch, production ref guard; no automatic generation or Worker changes during audit | Source verified; candidate |
| A03 High | Bundled audio cache trusted prior invalid responses, parallel full and range requests duplicated downloads; service-worker.js | Validate complete audio bytes, purge invalid cached response only, coalesce concurrent requests, preserve range support | Browser regression added; candidate |
| A04 High | Invalid saved history/tallies could break rendering or analytics; app.js | Sanitize malformed records and numeric fields while retaining valid records and stable IDs | Source and browser regression; candidate |
| A05 Medium | Explorer search only recognized exact punctuation and accent variants or full English gloss; explorer.js | Rank exact matches, normalized fallback, retain ñ, handle slash and semicolon glosses and common infinitive search | Automated rank tests passed; candidate |
| A06 Medium | Explorer incorrectly suggested a Spanish breakdown for unknown English queries; explorer.js, study-tools.js | Explicit breakdown action; honest fallback for unknown content; safe URL decoding | Unit/browser checks; candidate |
| A07 Medium | Explorer only offered four of ten verb tenses; conjugations.js, explorer.js | Show all ten; correct traer irregular participle to traído | 54 verbs × 10 tenses structural check and exact regression passed; candidate |
| A08 Medium | Explorer favorites and search history excluded from backups; progress-tools.js, app.js | Optional backwards-compatible fields and rollback; preserve existing Explorer data when restoring older backup | Browser test added; candidate |
| A09 Medium | Explorer could continue prior recording when search changed; explorer.js, app.js | Stop the shared playback controller on new search and selection | Browser playback regression; candidate |
| A10 Medium | No real dark-mode preference; styles.css, experience-210.js | System/light/dark with persisted preference, shared palette, focus styling | Desktop/mobile/tablet navigation and theme checks; candidate |
| A11 Medium | Worker refused legitimate Pre-A1 tutor inputs; accepted nested quota paths; backend/worker.mjs | Accept Pre-A1 and exact internal route names | Mock backend tests passed; source only, live Worker not changed |
| A12 Medium | Course worker accepted ID3-only payload as recording and matched nested owner route; backend/course-audio.mjs | Reject truncated ID3, require exact routes | Mock authentication/MP3 tests passed; source only |
| A13 Low | Displayed version and cache shell versions differed; app.js, index.html, service-worker.js | Coordinated 3.06 build and offline assets | Static cache/version consistency passed; candidate |
| A14 Medium | Prior CI omitted full curriculum structural checks, backend edge cases, all-module syntax and real cache tests | Expand audio-checks and test suites; correction regression for previously reported translation | Node checks locally passed; full repo CI pending |
| A15 Medium (open) | Duplicate legacy beta frontend and backend copies, duplicate queue module | Keep intact; current root app and active worker imports identified; do not delete without confirming deployment and queue dependencies | Legacy tree inventory reviewed; full semantic parity not tested |
| A16 Medium (open) | Remote R2, deployed Worker, schedules and live quotas not inspectable with available Cloudflare API permissions (403) | No speculative infrastructure changes; backend tests use isolated fake storage and no paid model calls | Live configuration and Worker deployment remain unverified |
| A17 Medium (open) | Audio lab inventory is large and loaded with the application | Candidate leaves inventory and queue untouched; measure loading and consider lazy-load in a separately tested change | No real-device performance trace; open |
| A18 Medium (open) | Course semantic review requires Mexican Spanish review of every prompt, accepted variant, explanation and source recording | Structural and targeted linguistic tests, including conjugation and prior correction; no claim that every lesson is semantically correct | 250 lessons, 1,794 canonical activities, 552 vocabulary rows, 14 immersion passages, 4 scene datasets; manual semantic audit remains |
| A19 Medium (open) | Remote manifest verifies mappings but not actual acoustic/text alignment or R2 object integrity | Existing playback regression uses fixtures and real bundled file checks; preserve voice and all assets | Full remote file decoding/listening and phoneme-level sync not verified |
| A20 Medium (open) | Explorer local lookup intentionally does not provide complete open-ended translation, idioms, slang or grammatical analysis for unseen queries | Prioritize local results and explicit breakdown, no new paid provider; unknown queries honestly state limitation | Open-ended AI, offline device coverage and billing controls on deployed Worker are unverified |
| A21 Medium (open) | Runtime has no dependency manifest; CI uses pinned Playwright but security advisory and full dependency scan not established | Syntax/test coverage expanded; no new dependencies | No vulnerability-free claim; complete supply chain audit remains |
| A22 Medium (open) | Browser tests target Chromium viewports, not physical devices or complete WCAG review | Add desktop, tablet and mobile route sweep and offline regression | Not a substitute for iOS Safari, hardware audio, full contrast or accessibility audit |

## Tests
Local: content-check, audit-check, backend-audit, word-study, correction test and JS syntax checks passed. Full GitHub CI checks every tracked JS module, cached asset references, bundled files, FFprobe when installed and Chromium user journeys. Browser mocks isolate remote audio and paid endpoints. Production deployment must wait for passing candidate CI.

## Remaining limitations
No destructive data or infrastructure action. Full native-device, cross-browser, every-card linguistic/recording review, dependency advisory scan, real R2 inventory and live Worker settings are not complete. Prior adaptive grading, retention, lesson checkpoint, shared playback and animation tests remain enabled. The audio queue is preserved, not regenerated.
