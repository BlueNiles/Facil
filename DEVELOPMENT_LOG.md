# Fácil 3.0 development log

## 2026-12-07

- GitHub Actions run 47912354771 could not fetch the 64-character event commit. GitHub's commit API resolved it as the development branch tip. Run 47921183446 fetched the named ref and reported `mismatched algorithms: client sha1; server sha256`.
- Audio CI initializes the correct Git object format, fetches and verifies the event commit, and installs Playwright and Chromium for the Foundation pilot suite.
- Javier lookup accepts an omitted opening question or exclamation mark while preserving accent distinctions and terminal intonation. Concurrent public clip requests share a download. Playback can use validated public audio when Cache Storage is unavailable.
- Local verification passed `node --check experience.js` and all seven groups in `tests/word-study.test.cjs`.
- Next, verify Actions and desktop/mobile audio playback, review remaining playback conflicts and offline behavior, and complete Phase 2 and Explorer before merging validated work to `redesign`.
- Run 47921478973 verified the SHA-256 checkout and passed the syntax and word-study checks. Chromium installation rejected Ubuntu 26.04, so the audio workflow now uses Ubuntu 24.04.
- Audio now ignores duplicate in-flight lesson requests and repeated Immersion playback taps. Immersion recording animation follows media playback, and offline cache eviction preserves the starter recordings.
