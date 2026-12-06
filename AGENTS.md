# Fácil project instructions

## Product and learning goals
- Fácil is a free, original Mexican Spanish learning app. Keep the guided Pre-A1 through C2 progression, heritage-speaker pathway, comprehensible input, spaced retrieval, immersion, and practical communication. Do not promise fluency or CEFR certification based on app completion.
- Keep lessons focused: short instructions, clear tasks, minimal interruptions, optional help, and gradually less English. No hearts, punishment for errors, ads, paywalls, mandatory accounts, or unnecessary paid services.
- Preserve Javier's existing recorded audio and Mexican Spanish pronunciation. Do not regenerate existing clips or change audio queue ordering, R2, Worker settings, secrets, or billing without explicit approval.
- Keep original characters and course content; use natural Mexican Spanish and review valid alternatives, accents, register, and grammar. Isaiah uses his established English pronunciation.

## Grading and exercise quality
- Use the shared grading policy in quality.js for typed answers wherever applicable. Ignore ordinary punctuation, capitalization, and harmless whitespace differences. In ordinary communication practice, accept unambiguous minor keyboard/spelling/accents errors with gentle canonical spelling feedback, not a lost point. Preserve distinctions that change meaning or the grammar being tested.
- Explicit spelling, accent, conjugation and dictation tasks may require the targeted form; communicate this clearly. Do not make unrelated formatting count as wrong. Multiple-choice answers remain exact selections. Never use broad fuzzy matching that accepts wrong meaning.
- Shuffle both matching columns independently, prevent fully aligned answer columns for two or more distinct pairs, preserve stable pair identities and ensure every correct pairing is possible. Avoid answer leaks and malformed word tiles.
- Add regression tests for each reproduced bug, including alternate valid answers and negative cases. Do not weaken tests merely to make them pass.

## Engineering and releases
- Current live branch: redesign. Use quality-audit or a separate feature branch. Never merge, publish, deploy, trigger paid audio generation, or change infrastructure without the owner's explicit release approval.
- Preserve existing lesson/activity IDs, saved progress, backup compatibility, prerequisites, adaptive learning, offline PWA behavior, and current features. Avoid broad rewrites when a focused shared fix is sufficient.
- Use free local Node checks and Playwright browser tests, including desktop and mobile, offline and saved-progress checks where relevant. Mock or block external paid API calls in tests. Run node content-check.mjs before release; report exactly which tests ran and any failures or untested paths.
- Update service worker and changed asset cache versions together before release. Keep the existing GitHub Pages + Cloudflare Workers + R2 architecture.
- Separate verified bugs from hypotheses. Report evidence, reproduction, fixes, tests, limitations and remaining curriculum/editorial review. Do not claim a complete audit from structural tests alone.
