# Fácil 3.0 development log

## 2026-12-07

- GitHub Actions run 47912354771 could not fetch the 64-character event commit. GitHub's commit API resolved it as the development branch tip. Run 47921183446 fetched the named ref and reported `mismatched algorithms: client sha1; server sha256`.
- Audio CI initializes the correct Git object format, fetches and verifies the event commit, and installs Playwright and Chromium for the Foundation pilot suite.
- Javier lookup accepts an omitted opening question or exclamation mark while preserving accent distinctions and terminal intonation. Concurrent public clip requests share a download. Playback can use validated public audio when Cache Storage is unavailable.
- Local verification passed `node --check experience.js` and all seven groups in `tests/word-study.test.cjs`.
- Next, verify Actions and desktop/mobile audio playback, review remaining playback conflicts and offline behavior, and complete Phase 2 and Explorer before merging validated work to `redesign`.
- Run 47921478973 verified the SHA-256 checkout and passed the syntax and word-study checks. Chromium installation rejected Ubuntu 26.04, so the audio workflow now uses Ubuntu 24.04.
- Audio now ignores duplicate in-flight lesson requests and repeated Immersion playback taps. Immersion recording animation follows media playback, and offline cache eviction preserves the starter recordings.
- Audio run 47921988033 and PR run 47922301636 passed the unit and desktop/mobile Chromium suites. PR #1 merged to redesign.
- Ordinary lesson answers now save the answer, mastery and resume checkpoint in a single write. Preparing the next exercise stops the prior exercise's audio.
- Explorer searches course vocabulary and immersion sentences in both languages, shows the existing word-study explanations and verb forms, uses Javier recordings, and saves favorites and search history locally. Entries can be saved into the existing spaced-review queue.
- Explorer starts with zero inference requests. Cloudflare Workers AI has an account-wide free allowance of 10,000 Neurons per day. Workers Paid can bill overages. Groq Free limits vary by model. Before enabling live lookup, verify plan eligibility and implement server-side reservation, reviewed translation caching and an authenticated owner dashboard. Existing tutor and recording quotas share their Cloudflare account allowance.

### Release verification

- PR #2 merged as `2f224c3af0f84421ef229f3c13bf78bb5e793aae443b81ef476c12f6bf0ee14e`. Development run 47923385522, PR run 47923796876, and production run 47924167268 passed. Pages deployment 47924164763 succeeded.
- A direct HTTPS request to the public pilot returned `experience.js?v=301-audio`, `explorer.js?v=302`, and `app.js?v=302`. The in-app browser still showed the old shell during the smoke check. Sentence playback completed in that browser.
- The public Worker manifest reported 10,000 total with 9,994 entries. It has “Buenos días” and “el zapato”; “Buenos” and “días” are absent as standalone entries. This is a coverage observation, not a full recording audit.
- Cloudflare account access was available, but subscription reads returned a repeated authentication prompt. Explorer has no live provider calls. Remaining work includes reviewing audio coverage and offline playback, broader Phase 2 learning and accessibility refinements, and validating free-plan availability before enabling AI lookup, provider quotas, and the owner dashboard.

- Added `?explorer=1` and a visible lookup link in Practice. The Explorer page now explains which searches are covered. Desktop and mobile CI exercise the direct link.

- Explorer can break unfamiliar Spanish sentences into reviewed words and expressions without inference. Audio controls are visible, report Javier playback status, allow safe vocabulary aliases, and offer device voice for missing Javier clips. The production Worker serves a valid standalone `antojo` recording; `Buenos` and `días` remain uncovered as standalone clips.

### Javier recording coverage audit

Compared the public Worker manifest and bundled starter manifest with the application's recording matcher. The Worker returned 9,994 public entries and reported a total of 10,000. The count covers the recording catalog and does not measure coverage of learner-facing audio buttons.

| Surface | Distinct text | Matching recording | With a noun article | Missing |
| --- | ---: | ---: | ---: | ---: |
| Six Foundation lessons, listening prompts | 5 | 3 | 0 | 2 |
| Six Foundation lessons, teaching phrases | 29 | 14 | 2 | 13 |
| Six Foundation lessons, individual teaching words | 46 | 8 | 5 | 33 |
| Main Explorer vocabulary bank, headwords | 552 | 552 | 0 | 0 |
| Main Explorer vocabulary bank, full example sentences | 546 | 15 | 0 | 531 |
| Main Explorer vocabulary bank, distinct words in headwords and examples | 901 | 128 | 431 | 342 |

#### First recording batch

The following 39 texts are deduplicated across the three Foundation surfaces, retaining accents and question or exclamation intonation. The list identifies missing matches, so it should be checked against the latest manifest and R2 before generation. No audio was generated.

1. **Strict listening prompts (2)** — cinco / Más despacio, por favor.
2. **Individual teaching words (32 additional)** — Buenos, días, Me, llamo, Ana, Mucho, gusto, Hasta, luego, jamón, cómo, estás, Bien, Por, favor, uno, dos, tres, seis, siete, nueve, llamas, Soy, de, Quiero, No, entiendo, Puede, repetir, Estoy, aprendiendo, español.
3. **Teaching phrases (5 additional)** — Bien, gracias. / dos tacos / Quiero agua, por favor. / No entiendo. / Estoy aprendiendo español.

Separate isolated recordings for niño, zapato, tacos, estudiante, and agua are lower priority because those buttons already resolve to Javier clips that include the article. Audit checks manifest matches and does not certify every audio file or cover every Explorer data source. Confirm free allocation before starting new Javier synthesis. Keep the first batch separate from the automatic bulk queue until its cost and limits are verified.

## 3.08-friendly — learner-first candidate

- New home layout places the original Javier mascot and next lesson / existing pathway above quick review, vocabulary and conversation shortcuts. Secondary study plans, stories, daily word and tools remain reachable.
- Existing mascot uses an entrance with alternating locally deformed trouser and shoe regions, arm movement, original facial texture, blinking and the existing audio-driven viseme approximation. This is a 2D front-facing gait, not a fully rigged 3D walk. Motion setting and OS reduced motion suppress animation.
- Explicitly Spanish reading text and conjugation forms get independent full-phrase and word pronunciation controls. Grade-bearing choices and unrevealed assessment content are not changed. Shared Javier recordings remain preferred; eligible study taps automatically fall back to an installed Spanish device voice and identify the source. If none is available, retry or device controls remain visible. Strict recorded listening and placement keep their existing safeguards.
- Existing content, audio assets, R2, generation caps, credentials and progress schema are unchanged. No paid synthesis triggered. Shared accessibility/responsiveness refinements are applied to pages; complete per-page visual review and real-device audio testing remain necessary.
- Local syntax, content, structural audit and word-study tests passed. Full browser suite could not start locally (Chromium binary missing); added homepage and fallback regression checks for GitHub CI. Production promotion requires passing CI and visual verification. Full object-by-object remote recording audit remains outstanding.
- Live R2 metadata inventory (read-only): paginated all ten pages of `clips/`, returning 9,991 distinct MP3 objects totaling 190,483,776 bytes. All keys matched the expected hash format; every object had audio/mpeg metadata and a size between 3,888 and 192,816 bytes. This does not establish acoustic correctness, manifest coverage or that each object decodes successfully.
- First candidate CI passed all non-browser checks but the homepage test missed the transient entrance. Start the gait only after the image loads and test a persistent count of actual rendered walking frames before the remaining desktop/mobile tests.
- Cross-checked the complete R2 object inventory against the server's distinct recording queue: 9,991 of 9,992 expected remote hashes exist, with no extra objects. The only missing R2 object is the original `Hola` clip. Legacy recordings can also be served from Durable Object storage, so this is not proof of an unavailable public clip; no regeneration performed.
- Second browser run passed the new animated entrance and several real learning flows, then detected an accessibility regression: a heading's nested audio buttons changed its computed accessible name. Keep the original Spanish heading accessible name while retaining independent pronunciation buttons.
- Full candidate CI succeeded in run 47962579732 (commit 61e43badfff5d15778767df9a3610a88406ebfba082ad9d5cd7c7b4b2560926b). Both desktop and mobile completed 32 major route renders, learning/progress, word and phrase playback fixtures, and real offline service worker byte-range audio. Local machine had no working Chromium; GitHub CI supplied the browser checks. See AUDIO_COVERAGE_308.md and the inactive prioritized recording review list for confirmed gaps.
- Reconciled redesign and facil-3.0 histories after verifying that all pre-existing application files reported in the branch comparison matched at baseline and the production development log was a prefix of the development branch log. No existing backup branch deleted; no Worker deployment or audio-generation workflow triggered.

## Cruz 3D speaking character (on by default; `?cruz3d=0` turns it off)
- Cruz’s Meshy model ("Open Arms Smile") replaces his portrait (public or private-pack, at the owner’s request) in the Lost-and-found mission only after it loads and renders; the portrait remains the fallback (missing model, WebGL loss, ?cruz3d=0).
- `models/Facil_Cruz_Talking.glb` carries L's eight facial controls (SmileSoft, viseme_A/E/I/O/U/MBP/FV), sculpted from the base mesh with no new paid generation; textures are 1024 WebP. Idle and Jump clips had hip yaw drift and forward root motion removed so he stays in frame.
- Mouth follows the existing Javier narration through a read-only `window.FacilTeacherPose` bridge (same transcript + recording-energy estimate as the 2D mascot). No new voice, TTS or audio routing; Cruz-specific recordings would need owner voice selection per AUDIO-POLICY.
- Correct answers trigger the jump; encourage nods; drag/spin turns the model; reduced motion freezes it. Quiz scoring and progress unchanged. Test: `tests/cruz-3d-browser.test.cjs` (desktop + mobile, fallback).
- Face update: Cruz now uses the stabilized (non-droopy) face geometry and textures from the Holiday Rush runner build of the same model (same 33,989-vertex mesh, aligned to the Meshy rig); mouth controls were re-sculpted on it.
