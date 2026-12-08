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
- [ ] Preserve mascot appearance and movement; rotate all five reactions: ¿Mande?, ¿Qué onda?, ¡Ay, ay!, ¡Ay!, ¡Oye! without consecutive repeats; return to center; fix oversized green backgrounds on all standing-Javier screens.
- [ ] Build reproducible inventory from authored Spanish content including examples, questions, answers, stories, roleplays, immersion, vocabulary, audio lab, placement, conjugations, adaptive variants. Preserve accents and punctuation, deduplicate against local/live recordings and valid aliases. Do not generate English or arbitrary strings.
- [ ] Verify worker queue source, owner status and remaining character cap. Append only confirmed gaps, preserve existing queue order, cursor, storage and recordings. Prioritize homepage/Pre-A1/A1. No unnecessary paid generation.
- [ ] Verify each batch public manifest, clip HTTP/decode, actual UI playback. Add automated coverage and regression tests, mobile and desktop.
- [ ] Update both cache versions, run CI, verify branch before production publish. Preserve learner progress.
- [ ] Publish only verified fixes, verify live build and rollback readiness.
## Current state
Repair branch only; no new audio generated or production deployment during audit. Existing repair commits are not yet tested. User approved coordinated project; avoid asking for repeated approval for routine steps. Report actual results and blockers.
