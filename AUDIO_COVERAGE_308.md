# 3.08 Javier coverage audit (December 7, 2026)

Read-only inventory cross-check: 9,991 R2 clips, 190,483,776 bytes; all object names, sizes and MIME metadata passed. The queue expects 9,992 unique remote clips plus eight bundled clips. Only the original `Hola` hash is absent in R2; the legacy Durable Object path may serve it. This is not a claim that those recordings decode, sound correct, or that current live manifest entries map to all the assets.

The table uses the same client matcher as the app, with R2-confirmed queue entries plus bundled manifest. Distinct texts are NFC/case deduplicated; exact includes punctuation-normalized matches. Article aliases are separately counted. An absent match means **no confirmed recording** for that displayed text in these sources; it may use labeled Spanish device voice. It does not mean the original 10,000 catalog is missing. The audit covers canonical course, foundation, main vocabulary, conjugation tables and immersion passages, not every dynamic or generated lesson variant, user-entered phrase, or every story/formula/roleplay.

| Surface | Distinct | Exact/normalized | Article alias | No confirmed match |
|---|---:|---:|---:|---:|
| Foundation teaching phrases | 29 | 13 | 2 | 14 |
| Foundation teaching phrases — individual words | 46 | 7 | 5 | 34 |
| Foundation listening prompts | 5 | 3 | 0 | 2 |
| Foundation listening prompts — individual words | 14 | 3 | 0 | 11 |
| Course listening prompts | 199 | 122 | 0 | 77 |
| Course listening prompts — individual words | 616 | 43 | 69 | 504 |
| Course examples | 629 | 435 | 0 | 194 |
| Course examples — individual words | 1096 | 71 | 136 | 889 |
| Vocabulary headwords | 552 | 552 | 0 | 0 |
| Vocabulary headwords — individual words | 558 | 120 | 417 | 21 |
| Vocabulary example sentences | 546 | 15 | 0 | 531 |
| Vocabulary example sentences — individual words | 830 | 70 | 418 | 342 |
| Conjugation forms | 2390 | 3 | 6 | 2381 |
| Conjugation forms — individual words | 1702 | 3 | 8 | 1691 |
| Immersion passage sentences | 64 | 2 | 0 | 62 |
| Immersion passage sentences — individual words | 517 | 25 | 53 | 439 |

## Prioritized recording candidates

`audio-coverage-308-candidates.json` contains 4,402 unique candidate texts, in priority order. Foundation listening/teaching and course listening are first, followed by examples, isolated words and conjugation forms. `Hola` excluded pending legacy lookup. This is a **review list**, not an active recording queue. It neither alters the server queue nor triggers generation. Before recording, recheck the latest live manifest and existing R2/legacy objects; review natural Mexican Spanish, pronunciation and context; verify cost and remaining quota. Preserve existing recordings. Do not append or activate a bulk batch without those checks.
