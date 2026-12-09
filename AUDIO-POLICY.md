# Fácil — Javier audio policy

Mandatory for all future development. Use Javier's Mexican Spanish voice exclusively; never use device or robotic speech fallback.

## Resolution order
1. Reuse exact existing recordings.
2. Reuse safe normalized matches (case, punctuation, Unicode); preserve accents, conjugation, gender, meaning and question intonation.
3. Search existing recordings for exact contiguous reusable phrases or words. Extract only with verified audio alignment and clean boundaries.
4. Prefer longer segments; assemble only when pronunciation, rhythm, intonation and naturalness are validated. Never treat text coverage alone as proof of audio quality.
5. Generate only genuinely missing or unsuitable targets, within approved usage limits. Deduplicate and persist validated results in the shared index and cache.

Use a centralized resolver for every clickable Spanish audio target across all features and levels. Preserve existing recordings, append-only queues, learner progress, approved design and mascot appearance, movement and sayings. Background playback must not cause layout shifts, scrolling or temporary controls/status messages. Support rapid repeated taps.

## Release gate
Audit actual clickable targets when content changes. Report exact matches, safe aliases, reusable segments, validated assemblies, missing/corrupt recordings and estimated generation cost. Test actual playback and repeated taps on desktop and mobile; do not claim full coverage from index checks alone. Verify naturalness of assembled clips before publishing. Update relevant caches and verify live deployment. Do not generate duplicates or overwrite working recordings unnecessarily.
