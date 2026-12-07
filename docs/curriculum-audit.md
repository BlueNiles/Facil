# Fácil 2.12 curriculum audit — first pass
Date: 2026-12-06. Branch: quality-audit. Read-only curriculum analysis; no learner content changed by this report.

## Scope and evidence
Inspected the course constructors, level extensions, variant generator, shared grading, foundations/placement, immersion, conversation simulator, writing workshop UI and progression logic. Loaded the curriculum and generated decks in a Node VM from a local copy whose relevant curriculum, pathway, immersion, conversation and grading file contents matched the GitHub branch (length and FNV-1a checksum). The existing structural test passes locally: 5,410 generated course exercises, 485 matching exercises x 22 shuffle trials. This is not a complete line-by-line linguistic review or browser validation. GitHub Actions run 47718108712 failed at checkout (remote commit ref unavailable); no browser test results yet.

## Inventory
| Level | Teaching lessons | Units | Course assessments | Base teaching activities | Translation/build/matching | Dedicated immersion passages |
|---|---:|---:|---:|---:|---:|---:|
| Pre-A1 | 6 | separate pathway | 18 practice questions, not formal assessments | separate | separate | 2 |
| A1 | 51 | 13 | 15 | 357 | 162 | 2 |
| A2 | 39 | 10 | 12 | 273 | 117 | 2 |
| B1 | 39 | 10 | 12 | 273 | 117 | 2 |
| B2 | 24 | 8 | 10 | 168 | 72 | 2 |
| C1 | 15 | 5 | 7 | 105 | 45 | 2 |
| C2 | 18 | 6 | 8 | 126 | 54 | 2 |
Totals: 192 teaching lessons including 6 foundations, 52 A1–C2 units, 64 course assessments, 1,302 base teaching activities, 43 writing workshops. The 5,410 count includes assessment and lesson variants; do not present these as 5,410 independent concepts.

## P0/P1: verified grading and assessment issues
1. **Accept valid Spanish alternatives.** 186 of 187 base translation exercises have exactly one accepted answer; 560 of 563 typed base activities have one target (many are intentionally constrained). In balanced mode, "Trabajo." is rejected for a1-2-regular-ar-verbs-q4 ("I work." -> "Yo trabajo."). "Soy enfermera." is rejected for a1-2-ser-or-estar-in-context-q4, while a1-7-school-work-and-professions-q4 has the same English prompt but only accepts "Soy enfermera." Both gendered forms are valid absent context. "Hola, ¿qué tal?" is rejected for the first greeting translation. The reported "Tu comes fruta?" now passes the shared grader for "Tú comes fruta." in isolation. The original period-only UI error remains unreproduced.
   - Fix by explicitly curated, context-aware answer sets for free translations and constrained slots; retain canonical spelling feedback. Do not globally delete pronouns, change genders or conflate tense/person. Keep IDs and original audio; propagate reviewed alternatives to variants, assessments and review paths. Add positive and negative regression cases.
2. **Assessment variants do not preserve measured skill.** lesson-variants.js buildDecks() maps a source exercise index into alternate decks that deliberately rearrange formats. Of 984 alternate assessment slots (492 base questions x 2), 590 change exercise type, including 88 build -> matching, 47 listening -> MCQ, 36 listening -> text and 66 reading -> listening. Example a1-1-assessment variant 1 changes a listening question into "What does this mean?". This makes retry scores less comparable. Preserve stable IDs and test objectives/skill equivalence; build same-skill alternatives or retain the original until reviewed.
3. **Capstones under-measure production.** Original B1/B2/C1/C2 cumulative checks contain only reading and word-building (18/12/6/6 items respectively). New application checks contain six items per level (two listening, two reading, two text). Useful internal checks, not evidence of CEFR mastery. Add separate listening comprehension, independent writing, and guided spoken self-assessment with rubrics and new material; do not make unvalidated speech recognition a pronunciation score or retroactively revoke mastery.
4. **One explicit teaching inaccuracy:** course-expansion.js, A1 "Object pronouns in short exchanges": "Me and te can replace I/me and you." Direct object me means me, not subject I. Correct explanation and distinguish subject yo/tú from object me/te. Review remaining grammar notes for oversimplifications.
5. **Teach before testing.** A1 first greeting lesson tests gracias without introducing it in that lesson's examples or teaching. Pre-A1 teaches it, but foundations can be skipped. A1 "Ask simple questions" tests por qué before teaching it in the lesson. Add concise teaching/recall support without changing legacy IDs.

## P1: learning design and progression
- All 189 base listening activities (51+41+40+24+15+18) are typed dictation, not audio-only meaning questions. Dedicated immersion does provide comprehension and conversation simulator provides contextual interaction, but these are separate tools. Integrate comprehension before transcription into the recommended learning path; preserve dictation as an explicit spelling skill. Count independent comprehension separately from transcript-assisted practice.
- B2–C2 retain a fixed seven-item template, with 171 of 399 base activities translation/build/matching (~43%). Advanced immersion passages are only 93–120 words. Two passages per level cannot provide sufficient sustained input on their own. Gradually shift advanced practice to Spanish instructions, extended authentic-style passages, inference, paraphrase, argument, mediation, and independent responses. Keep optional English help, not mandatory English translation.
- Pre-A1 has six useful foundation lessons but all 18 questions are multiple choice, audio is optional, and each wrong answer is shown before retry. Add listening discrimination, visual comprehension and recall; label completion as guided practice rather than mastery.
- The base A1 sequence introduces conjugation and ser/estar before the main sounds/spelling and noun/article lessons. Foundations mitigate this for true beginners. Add short prerequisite scaffolding or a recommended order without changing existing IDs or locking existing learners out.
- Existing extension units are recommended after original level checks, but not retroactive gates. Keep that compatibility. Integrate communicative repair earlier via optional micropractice rather than requiring a late extension.
- Writing workshops have useful models and self-check rubrics. Local mechanics checks explicitly do not assess meaning, task accuracy or full grammar. Preserve honest labeling and keep AI optional; expand free model/rubric-based revision. Conversation simulator appropriately treats unrecognized responses as unknown, not automatically incorrect.

## Recommended release work
1. Audit and curate accepted answer sets across every level and generated exercise path; explicit constraints where relevant; add tests for valid alternatives, incorrect meaning, accent/format differences.
2. Fix same-skill assessment variant generation and add objective coverage checks. Keep IDs and progress compatible.
3. Correct verified teaching inaccuracies and teach-before-test gaps. Perform fluent Mexican Spanish editorial review of all examples, translations, distractors and explanations, including ambiguity and regional usage.
4. Design a guided progression: Pre-A1/A1 sound, image, phrase and recall; A2 practical comprehension and sentence creation; B1 connected stories and Spanish prompts; B2 longer input and reasoned replies; C1 register, implication and synthesis; C2 precision, ambiguity and mediation. Integrate existing immersion, conversation and writing resources before creating more. Add new recordings only with explicit approval.
5. Audit user-facing navigation and accessibility in actual desktop/mobile browsers. Resolve CI checkout, verify offline and saved progress, and reproduce the reported grading issue. No paid APIs in tests.
6. Report remaining limitations and obtain explicit release approval before merging to redesign. Do not claim certified proficiency, native-level fluency, or exhaustive accuracy based on internal scores.

## Source files
curriculum.js; curriculum-29.js; course-expansion.js; b1-curriculum.js; b2-curriculum.js; c1-c2-curriculum.js; lesson-variants.js; quality.js; pathway-data.js; pathway.js; immersion-data.js; immersion.js; conversation-data.js; conversation-simulator.js; app.js; content-check.mjs.

## Follow-up editorial and UI pass
- Clarified seven English singular-person prompts in B1 and extension lessons, and a plural direct-object example in A2, retaining Spanish recordings. Removed conflicting number-changing translation alternatives and added negative tests.
- Added context-specific valid fill-in alternatives for A2 scheduling and B2 clarification. Explicitly constrained informal contigo and the encontrar form; added event-location ser explanation.
- Shared normalization now preserves word boundaries at punctuation. Balanced grading permits omitted accents on explicit interrogative words and contextual estar forms inside questions; strict spelling and meaning contrasts remain protected. Added pronoun matching invariants.
- Reduced completion-screen controls; retained secondary practice under a disclosure. Course-linked B1+ conversation opens independent response mode, and simulator normalization now uses shared quality logic.
- Extended browser coverage to B2 reading-only comprehension, model response, no unavailable audio controls and horizontal overflow at desktop/mobile widths.
- Verified GitHub Actions run 47721095253: all 5,410 generated course exercises, 395 matching exercises x 22 trials, 21 immersion activities, targeted grading and pronoun tests, desktop/mobile first lesson and extended reading passed. Later simulator changes have additional curated-response checks pending CI.
- Remaining: full independent fluent editorial review, assessment objective redesign beyond format consistency, more advanced listening, broader accessibility/offline and saved-progress migration tests. No production curriculum release or new audio spending authorized in this pass.

## Listening comprehension follow-up
- Seven new optional listening challenges (Pre-A1 through C2), 25 meaning-focused questions and 26 existing queue phrases. Verified exact phrase coverage against both deployed and development recording queues; no queue entries or backend settings changed.
- The original 14 immersion passages are not present as exact phrases in the deployed 10,000-clip queue (some individual phrases have bundled equivalents). Do not imply those passages are fully recorded. Offer explicit device-voice/transcript assistance; do not silently substitute voices or generate new audio.
- New listening-only activities hide the transcript and questions until the learner finishes playback or explicitly requests assistance, then chooses to answer. Transcript/English assistance is separately tracked. Removed compulsory dictation from these activities; retained optional original expression/model responses.
- Browser checks use mocked playback and no external calls, so they verify the UI and tracking, not the actual availability, pronunciation or sound quality of Javier recordings. Advanced activities are short, not extended CEFR listening exams.
- Initial accessibility inspection: visible focus outlines, reduced-motion support, active navigation announcements and larger display options already exist. Remaining checks: focus after full DOM replacement (especially matching and immersion feedback), skip-to-content navigation, keyboard-only task completion, 320px/zoom reflow, contrast and screen-reader language changes. No claim of WCAG conformance.
