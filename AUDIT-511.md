# Fácil — course and mission audit, phase 1
2026-12-18 | Production reference: bd51cb4a7ce41426f7accb2b60e4a018883e66de84a9cd6f4525705af1aeb295 (Build 510).
Candidate: Build 511, audit-511-missions. Production stays unchanged during this candidate review.

## Verified baseline
Fetched 40 relevant source/test files at the exact production ref into a scratch checkout. Ran structural content and shell/version checks, local game/mission/review tests, backup and mock backend checks. Supporting assets and tests from the existing local checkout are not a fresh full repository clone. No paid provider called, no live learner progress accessed or cleared.

| Level | Lessons | Canonical activity records | All variant records | Distinct within each lesson* | Hand-curated variant lessons |
| --- | ---: | ---: | ---: | ---: | ---: |
| A1 | 66 | 489 | 1495 | 1215 | 19 |
| A2 | 51 | 375 | 1125 | 804 | 0 |
| B1 | 51 | 375 | 1125 | 796 | 0 |
| B2 | 34 | 234 | 702 | 492 | 0 |
| C1 | 22 | 147 | 441 | 300 | 0 |
| C2 | 26 | 174 | 522 | 351 | 0 |
| Total | 250 | 1794 | 5410 | 3958 | 19 |

*Exact content signature of exercise type, prompt, passage, audio, answer(s), pairs. Repetition includes intentional review/assessment; it is not a count of defective activities. Pre-A1 is separately implemented: six lessons and 41 stages based on the existing foundation test. 552 vocabulary rows, 54 conjugated verbs across 10 tenses.

## Severity and next repair
| Priority | Observation | Repair and acceptance |
|---|---|---|
| High | Only 19 of 250 lessons have hand-authored alternate example sets; 1,452 variant records repeat a signature within the same lesson. | Add genuinely new contexts and distractors aligned to each objective, preserve canonical IDs and mastery/checkpoint logic; verify unfamiliar application rather than memorization. |
| High | Mi Mundo uses 12 four-question baseline missions selected from 50 shared prompts. L has only four different prompts, and most other cast members have five to eight. | Expand original mission banks in stages, reuse only exact approved audio, build different communicative tasks (see pilot). |
| High | All neighborhood responses are selections from three English meanings; none tests a learner producing their own Spanish. Challenge changes transcript visibility, not the language objective. | Introduce graded Spanish replies, word building, role-appropriate choices and later optional speech with validated transcript and privacy; separate listening and assisted reading evidence. |
| High | Structural tests verify options, IDs, syntax, accent examples, not every translation, register or CEFR descriptor. Canonical activities have no explicit speaking exercise type. | Human-quality Mexican Spanish editorial review by level, acceptance of legitimate variants; measure listening, reading, writing and spoken interaction independently without claiming certified CEFR alignment. |
| Medium | Current adaptive course considers up to recent 12 distinct items by skill and level, but Mi Mundo uses coarse starter/challenge plus last score and has limited coverage. | Build per-objective mastery and delayed recall from existing evidence; no reset, no opaque difficulty jumps. |
| Medium | L's voice has 39 approved clips, currently only four used as mission prompts. Other cast audio uses Javier by design; full remote audio semantic/physical audit not performed. | Use approved inventory before generating, check clip text and actor routing, retain explicit transcript fallback. No robotic substitution. |
| Medium | experience.js is about 1.2 MB before compression; no device trace yet. | Profile first-load, cache, animation and media on desktop, iPhone Safari and Android; optimize lazily only after measurements; preserve reduced-motion behavior. |
| Pending | Security/budget/infrastructure verified in mock tests only; physical iPhone, full WCAG, live recordings, and semantic audit not completed. | Run actual browser/device checks and avoid any Worker deployment or paid generation without need. |

## Original mission pilot
L: four steps, 13 distinct exact approved recordings, 162 ordered question decks seen in a deterministic sweep of 1,000 seeds (previously four phrases and two decks). Nine new prompts: greeting, asking name, preferences, practice instructions, turn-taking, pursuing another point, scoring invitation, near miss and thanks. All original question keys and existing checkpoint/reward behavior kept. The baseline non-pilot bank remains unchanged. Saved expanded sessions still resolve after leaving the opt-in pilot; use a transcript if only L's pilot audio is unavailable. No new audio assets, Meshy changes, credits, voice generation, new UI or character generation. Tests compare every selected L prompt against the approved manifest and verify legacy checkpoints and actor isolation. This is a content-variety pilot, not a new conversation engine.

## Open educational resource plan
- Julia Farmer, Jeff Zamostny, Laura Hill and Stephanie Henderson Hollenbeck, *¡Bienvenidos!* (University System of Georgia), https://alg.manifoldapp.org/projects/bienvenidos — CC BY 4.0. Main thematic reference for beginning/intermediate.
- Mariana Stone, Elizabeth Combier, Kristi Hislope, Valerie Hastings, Rosaria Meek and Alvaro Torres-Calderon, *Hola a Todos: Elementary Spanish I* (2018), https://oer.galileo.usg.edu/languages-textbooks/3/ — CC BY 4.0.
- Yvonne Fuentes, Karen Dollinger and Elizabeth Solis, *Ahora en Contexto: Intermediate Spanish II* (University System of Georgia), https://alg.manifoldapp.org/projects/span2002-uwg — CC BY 4.0.
- License https://creativecommons.org/licenses/by/4.0/ — verify individual item licensing, preserve title/author/source/license and note adaptations. Avoid NC and ND content for a commercial app unless separate permission; SA requires same-license adaptations. No textbook expression/images/audio were copied into this pilot; original prompts were constructed around general communicative themes and existing owner-approved audio.

| Theme | Character / area | Original mission objective |
|---|---|---|
| Introductions, preferences, leisure | L | Greet, ask a name, discuss a hobby, follow game instructions, thank a teammate. |
| Family, home, food | Hoka | Ask ingredients, quantities and preferences; order and prepare a meal with step-by-step Spanish. |
| City, travel, shopping | Hannia | Ask directions, fares, schedules and explain itinerary changes. |
| Jobs, numbers, services | Lupe | Quote a cleaning job, agree on a time, check completion and issue invoice. |
| Health and conversation | María, Abel | Fictional language-only communication: appointment, symptoms, polite clarification and handoff vocabulary. No clinical instruction. |
| Media and cultural topics | Isaiah, radio | Discuss hobbies, summarize a report and describe events/opinions. |
| Narration, chronology, comparisons | Cruz, Pillo | Explain clues, tell a past event, describe routines and plans. |

## Candidate test gate
Local: 5,410 exercise records and 250 lesson/1,794 canonical activity integrity, 27 focused unit tests passing (including six Mi Mundo tests), backup and backend mock audits passed. Browser, actual device, CI and production publication remain separate gates. Source-level and automated checks are not an exhaustive linguistic, acoustic or usability audit. No cost charged by these tests.

