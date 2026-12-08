# Repair 319 — approved project checklist
Production: redesign build 318. Rollback: backup-318-before-regression-repairs. Do not reset learner progress or existing recordings.
## Verified findings
- Live manifest 10,022 keys; existing queue 10,028/10,028 complete; 400,000 attempted-character cap, remaining allowance unknown.
- Browser reproduced Buenos/días missing standalone audio and automatic error scrolling; full Buenos días plays.
- Initial ten-source scan: 15,035 distinct normalized targets, 5,093 candidate gaps, 77,702 normalized characters. Not final queue; aliases, authored Spanish fields, adaptive variants and punctuation require validation.
- Backend pages 100 entries, listing limit 200; verify full pipeline. Frontend previously rejected >15,000.
## Work
- [x] Preserve build 318 source backup.
- [x] Commit repair-branch removal of error scrolling and raise frontend manifest validation limit to 25,000 (untested).
- [ ] Validate existing repair-branch home controls, optional yo, greeting accents, tile spacing; preserve strict spelling exercises.
- [ ] Center Continue Learning above Change my study plan and Find my Spanish level; retain existing visual design.
- [ ] Remove name-based matching cues, avoid duplicate distractors, retain adaptive improvements.
- [ ] Fix tappable individual words and sentence icons; no robotic fallback or redundant bottom Hear Javier button. Compact errors, no page movement, test repeated taps.
- [ ] Preserve mascot appearance and movement; rotate all five reactions: ¿Mande?, ¿Qué onda?, ¡Ay, ay!, ¡Ay!, ¡Oye! without consecutive repeats; preserve existing movement and positioning (regression test only); fix oversized green backgrounds on all standing-Javier screens.
- [ ] Build reproducible inventory from authored Spanish content including examples, questions, answers, stories, roleplays, immersion, vocabulary, audio lab, placement, conjugations, adaptive variants. Preserve accents and punctuation, deduplicate against local/live recordings and valid aliases. Do not generate English or arbitrary strings.
- [ ] Verify worker queue source, owner status and remaining character cap. Append only confirmed gaps, preserve existing queue order, cursor, storage and recordings. Prioritize homepage/Pre-A1/A1. No unnecessary paid generation.
- [ ] Verify each batch public manifest, clip HTTP/decode, actual UI playback. Add automated coverage and regression tests, mobile and desktop.
- [ ] Update both cache versions, run CI, verify branch before production publish. Preserve learner progress.
- [ ] Publish only verified fixes, verify live build and rollback readiness.
## Current state
Repair branch only; no new audio generated or production deployment during audit. Existing repair commits are not yet tested. User approved coordinated project; avoid asking for repeated approval for routine steps. Report actual results and blockers.

## Verified progress — Dec 8
- Grading: optional yo and conversational greeting accents passed seven assertions; strict grading retained.
- Matching: common Abel for supported trailing vocatives; no same-row correct pairs for unique choices. All 872 permutations (2–6 choices) passed. Other name patterns and dynamic/foundation questions still need audit.
- CI: exact-commit API retrieval bypasses SHA-1/SHA-256 checkout incompatibility. Four test groups passed in run 48032575273.
- Word tiles: preserve original layout, spacing, colors and icon placement; only prevent word wrapping inside buttons. Browser verification pending. Earlier defensive adaptive filler deduplication is separate, not a reproduced user issue.
- Mascot: retain ¿Mande?, ¿Qué onda?, ¡Ay, ay!, ¡Ay!, ¡Oye!; no consecutive repeats. Missing audio and movement regression verification pending; user explicitly confirmed no movement changes.
- Core audit: 558 multiple-choice and 186 matching activities, zero flags under the specific name-signature checks; reported dynamic example not reproduced.
- Home controls and audio scroll/manifest fixes committed, unverified. No production deployment or new audio generation.
## Next batch
Prioritize audio inventory and exact queue source, home and tile browser verification, foundation/dynamic clue audit, then cache bump and integrated release tests. Keep backup and learner progress intact.

User clarification: only new mascot behavior is expanded sayings, including ¡Oye!; do not alter existing animation, appearance, timing or position.

## Current scope supersedes older checklist items
Preserve build 318 mascot movement, appearance and compact green backgrounds; regression-test only, do not redesign. Actual outstanding changes: missing audio, five sayings, homepage controls, optional yo, conversational accents, matching clues/positioning, and word text fitting. User requests batching implementation rather than repeated approvals. No new layout or animation changes without a reproduced defect.

## Dec 8 production audio verification
- All 19 extended queue MP3 objects exist in production R2 and have nonzero sizes. Worker contains the extended queue; existing 400,000 cap and minute schedule retained. No additional generation needed for this batch.
- Public manifest, decoding and UI playback remain release checks; storage existence alone does not establish playback.

## Priority queue extension — Dec 8
- Commit a8c71c498ff0c0f1891773d6714460030e680fd5c536542376449853254702f2 appends 30 targets to the 10,024 existing queue rows, preserving their order. Targets: ¡Oye!, Buenos, días, cómo, estás, soy, aprendiendo, español, quiero, estoy, me, llamo, Ana, María, hasta, mucho, luego, por, favor, tacos, agua, un, llamas, de, estudiante, no, entiendo, puede, repetir, repita.
- Before Worker publication verify latest live manifest and local aliases, remaining cap, queue prefix integrity and actual Worker source compatibility. Do not overwrite live bindings or reset cursor. Verify public manifest and playback after generation.
- Remaining release gates: tappable words and inline sentence audio, no robotic fallback or redundant button; broad matching clue coverage; original word tile layout; centered homepage controls; five mascot sayings with unchanged movement; compact green backgrounds; course-wide coverage; exact-commit CI and desktop/mobile tests; mergeability and deployment; live smoke test and rollback readiness.

## Production queue extension verified
- Cloudflare content-only deployment 9a2de38c76a846e8baa5980f7f3847d9 succeeded; all 10,024 existing queue keys matched in order before append. All 14 binding names, 400,000 cap, background flag and minute cron preserved.
- All 30 new R2 objects clips/319a...001 through ...01e exist with nonzero sizes. Generation complete for this batch. Public manifest and actual playback still require verification. Frontend not deployed.
