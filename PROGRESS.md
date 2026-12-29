# Exam Night — Project Handoff

Last updated: 2026-12-29

This file is the single source of truth for resuming the project in a new session or with a different model. Read it first, then continue from **Next steps**.

---

## 1. What we are building

A study platform for exam nights, covering all Level 2 / First semester subjects.

- **Content language:** English (the exams are in English).
- **UI language:** Arabic ⇄ English toggle (RTL/LTR).
- **Arabic hints:** collapsible hints for hard concepts.
- **Deployment:** Online-only static site (no service worker / no offline cache), so every visit loads the latest build.
- **Videos:** ignored completely; written content only.
- **Project location:**
  `/mnt/e53a0a0f-0a79-45e9-98ae-714e69243bd0/Study Notes/College/Level 2/First semester/exam-platform`

### Subjects — all ready

| ID | Subject | Chapters | Questions | Flashcards |
|---|---|---|---|---|
| `database` | Database Systems | 4 | 116 | 40 |
| `data-structure` | Data Structures | 8 | 368 | 50 |
| `linear-algebra` | Linear Algebra | 4 | 221 | 38 |
| `logical-programming` | Logical Programming | 6 | 182 | 56 |
| `microprocessor` | Microprocessor & Assembly | 4 | 147 | 33 |
| `qa-ac` | Quality Assurance & Control | 4 | 148 | 39 |
| `web` | Web Technology | 5 | 93 | 50 |
| **Total** | **7 subjects** | **35** | **1275** | **306** |

Every subject has: English summaries, **Arabic explanations** (English terms preserved), key terms, formulas, **worked examples (code + solved problems)**, Arabic hints, MCQs and True/False questions with explanations, and flashcards.

---

## 2. Decisions locked

1. Content (summaries, questions, answers) is **English**.
2. UI has a **language toggle** (Arabic default, English available).
3. **Arabic hints** are collapsible per chapter.
4. **Online-only:** no service worker or offline caching; every open/load fetches the latest deployed version.
5. **No videos** — written material only.
6. Design: warm paper background, vermilion primary, permanent ink sidebar, Space Grotesk (display) + Manrope (Latin body) + IBM Plex Sans Arabic + JetBrains Mono.
7. Light/dark mode.
8. No backend: progress stored in `localStorage`.
9. HashRouter + `base: './'` for static hosting anywhere.
10. Deployed as a **public GitHub Pages** site: <https://ahmedbadranz.github.io/exam-night/>.

---

## 3. Current status

### Done

- **GA4 analytics tracking (2026-12-28):** GTM (`GTM-N5RDNWJH`) in `index.html` still sends the initial page_view + enhanced measurement automatically. Because GTM overwrites `dataLayer.push` and the container has no custom-event tags, SPA route page_views and all app events go through a hidden same-origin iframe bridge: `public/analytics-bridge.html` loads `gtag.js` directly for `G-7BHNW4WKES` with `ga-disable-` on during boot (no duplicate auto page_view/scroll), enables after ~2.5s + ready message; `src/lib/analytics.ts` queues/bounds messages and stamps `page_location`/`page_title`. Same origin shares the `_ga` client/session ids with GTM. The bridge throttles relayed events to ≤16 per 6.5s (gtag.js silently drops events when its 20-event batch limit is hit) and flushes pending events on `pagehide`. `RouteAnalytics` in `App.tsx` sets meaningful `document.title` and sends SPA `page_view` with `route_path`, `content_group`, `subject_id`, `chapter_id`, `ui_language`. Tracked events: `page_view`, `language_change`, `theme_change`, `chapter_tab_view`, `explanation_language_change`, `chapter_complete`/`chapter_uncomplete`, `quiz_start`, `quiz_resume`, `quiz_answer`, `quiz_hint_shown`, `essay_model_answer_reveal`, `essay_self_mark`, `quiz_complete`, `flashcards_shuffle`, `flashcard_flip`, `flashcard_mark`, `flashcards_complete`, `flashcards_restart`, `search`, `search_result_click`, `tool_open`, `matrix_size_change`, `base_converter_base_change`, `truth_gate_change`, `pomodoro_preset_select`, `pomodoro_start`, `pomodoro_resume`, `pomodoro_pause`, `pomodoro_reset`, `pomodoro_complete`, `schedule_download`, `schedule_pdf_open`, `progress_reset`. No PII and no question/answer text is sent (IDs, counts, scores, booleans, route metadata only). Verified end-to-end by `tools/analytics-test.mjs` (GA collect requests are mocked locally so tests do not pollute real GA): 78 checks including GTM+bridge shared cid/sid, no bridge-page hits, all events/params, and graceful degradation when analytics/GTM are blocked. Custom params require registering custom dimensions in GA4 Admin → Data display → Custom definitions (e.g. `route_path`, `content_group`, `subject_id`, `chapter_id`, `ui_language`, `explanation_language`, `tab`, `mode`, `question_type`, `difficulty`, `start_source`, `completion_reason`, `result`, `tool`, `preset`, `source`, `search_term`, `result_type`, `format`); optionally mark key events as conversions.
- Vite + React + TypeScript + Tailwind v4.
- Full page set: Home, Subjects, Subject, Chapter, Quiz, Flashcards, Tools, Search, Progress, 404.
- Quiz engine: practice + exam mode, timer, explanations, retry wrong answers, keyboard shortcuts.
- **Practice resume persistence (2026-12-26):** in-progress practice sessions are saved per quiz route in `localStorage` (inside the existing progress state as `quizSessions`) with the exact queue order, current index, selected option, checked state, answers and hint state. Returning to the quiz shows a **Resume practice** card ("question X of Y" + progress bar) plus **Start over**; resuming continues at the saved question instead of restarting, including across reloads/browser restarts. Exam mode is not persisted and never overwrites a saved practice session. Finishing a practice quiz or resetting progress clears the saved session. Helper: `src/lib/quiz-session.ts`; covered by `tools/quiz-resume-test.mjs` at the 100/200/201 question boundaries.
- Flashcards: 3D flip, shuffle, known/review tracking.
- Tools: matrix determinant/inverse, number-base converter, 8086 physical address, truth tables, Pomodoro.
- Bilingual UI (AR/EN, RTL/LTR), light/dark theme, localStorage progress.
- **Pomodoro presets (2026-12-26):** the focus timer now offers 25/50-minute presets, a custom focus/break setup (focus 1–300 min, break 1–60 min), and an open-ended stopwatch mode that counts up without auto breaks; controls and labels are bilingual.
- **Subjects follow exam-timetable order everywhere (2026-12-29):** the canonical `subjects` array in `src/data/subjects.ts` is now sorted from `examSchedule` (Logical Programming → Linear Algebra → Web Technology → Database → QA & Control → Data Structures → Microprocessor), with any unscheduled subject appended after. Every subject list inherits that order — home subject cards, subjects page, sidebar, schedule links, search results, progress page (now using `subjects` directly), and the Home "continue studying" CTA/random pick (`readySubjects`).
- **Sticky explanation language switch (2026-12-26):** the Arabic/English explanation toggle in `ChapterPage` is now a sticky blurred pill just below the top bar on the Summary and Examples tabs, so readers can switch mid-scroll without returning to the top of the page.
- **Online-only fresh loading (2026-12-26):** removed VitePWA/service-worker precache and runtime caching. `public/sw.js` is now a self-destructing cleanup worker for returning visitors (clears caches, unregisters, reloads open tabs); `index.html` also unregisters any leftover workers and clears Cache Storage on load. No manifest/registerSW script is emitted. Verified with `tools/pwa-test.mjs`.
- **All seven subjects written and registered** (`status: 'ready'`).
- Home quick actions (random quiz / flashcards) now pick a **random ready subject** instead of always Database.
- **Deployed on GitHub Pages:** <https://ahmedbadranz.github.io/exam-night/> (public repo `ahmedbadranz/exam-night`, formerly `badranuxui/exam-night`). Auto-deploys on every push to `main` via `.github/workflows/deploy.yml`.
- **Scanned Data Structures exams OCR'd and mined.** `tools/ocr.py` (RapidOCR) + `tools/ocr-scans.sh` produced `content/ocr/`. The 2023/2024 and 2025/2026 finals, the solved midterm and the Arabic midterm added **73 new questions** (Data Structures 84 → 157). Answers were taken from the marked/circled options in the scans.
- The **official exam timetable** (`جدول الامتحانات.pdf`, 1 page) arrived on 2026-12-15 and is wired into the platform: a live countdown to the next exam on Home plus a dedicated **Schedule page** (`/schedule`, linked in the sidebar) with a polished hero, all 7 exams (course code, date, time, morning/evening period, status), the official instructions, and subject links. Dates/helpers live in `src/data/exam-schedule.ts` and `src/lib/exam-schedule.ts`; UI lives in `src/components/ExamSchedule.tsx` and `src/pages/SchedulePage.tsx`. The original PDF is uploaded as `public/exam-timetable.pdf` and is downloadable from both Home and the Schedule page (`download` attribute, localized filename).
- **Bilingual explanations:** every one of the 35 chapters now has an Arabic explanation (`summaryAr`) that keeps the English technical terms. In Arabic UI the Arabic explanation is shown by default, with a per-chapter **Arabic ⇄ English** toggle. Questions stay English in both modes.
- **Full Arabic parity:** all 35 `summaryAr` blocks were rewritten to match the English explanations section for section — same headings, tables, code fences and worked examples, with **≥70% Arabic word ratio** and translated example captions/solutions. Enforced automatically by `tools/language-parity-test.mjs` (use `node tools/set-summary-ar.mjs <file> <subject/chapter> <md>` to update one chapter safely). `tools/rtl-test.mjs` additionally verifies Arabic RTL alignment, table direction, right-aligned headers and clean rendering in the browser.
- **Worked examples:** 92 examples (C++, SQL, Prolog, assembly, HTML/CSS/JS, and solved problems) live in `src/data/enrichment/` and render in a dedicated **Examples** tab with code blocks and bilingual captions/solutions.
- **Lecture-order restructure:** Data Structures now has **8 chapters** matching the eight lectures — Overview, Pointers and Arrays, Linked Lists, Stacks, Queue, Trees, Binary Search Trees, Graphs — with the existing 157 questions redistributed and renumbered. No two lectures are merged.
- **New question banks added:** the 247-question Data Structures MCQ bank, the 85-question True/False bank, and the Database question bank were parsed, deduplicated against existing questions, and merged into `src/data/extra-questions.ts`. Data Structures grew 157 → 265, Database 78 → 109. Total **545 → 684**.
- **Answer-bearing PDFs mined (2026-12-07):** `tools/import-banks.mjs` parses the solved Prolog bank (250 MCQ + 150 T/F), the 105-question Microprocessor final MCQ, the Linear Algebra comprehensive bank (30 MCQ + 20 T/F), the Data Structures review bank (145 solved MCQ + 85 T/F), and the solved QA 103-question bank. After token-similarity deduplication, **629 new questions** were generated into `src/data/bank-questions.ts` and merged in `src/data/subjects.ts`. Totals: Prolog 55 → 379, Microprocessor 68 → 147, Linear Algebra 48 → 95, Data Structures 265 → 368, QA 70 → 146. Overall **684 → 1313**, with unique IDs and no cross-subject duplicates.
- **Data Structures explanations deepened:** all 8 chapters now carry a substantial "deep dive" layer (formal definitions, counting rules, traced insert/delete/traversal/queue examples, complexity derivations and exam traps). Word counts rose from 271–710 to **961–1443** English words per chapter, with matching Arabic depth. Data Structures examples grew from 13 to **21** (memory cost, pointer arithmetic, list reversal, balanced parentheses, circular wrap-around, tree reconstruction, two-child BST deletion, topological sort).
- **Depth pass completed across all seven subjects (2026-12-08):** every non-DS chapter gained the same deep-dive layer in English *and* Arabic — Database (architecture, ER→relational mapping, normalisation walk-throughs, SQL DDL), Linear Algebra (rank/consistency, Gauss–Jordan inverse, Cramer's rule), Logical Programming (terms/unification traces, list processing, cut/findall/trace), Microprocessor (binary arithmetic, physical-address and stack traces, addressing modes, flag/jump logic), QA & Control (test design, Cp/Cpk and control charts, value stream/takt/DMAIC, quality gurus/ISO 9001), and Web Technology (HTTP/DNS/URL pipeline, tables/forms/validation, CSS specificity/box model/flex-grid, JS event loop/closures/DOM/fetch). Each chapter now has formal definitions, step-by-step worked traces, comparison tables and exam traps; Arabic mirrors the English section for section. **12 new worked examples** were added (Microprocessor 4, QA 4, Web 4), bringing the total from 65 to **77**.
- **New source material integrated (2026-12-14):** audited the source folder against the 172-file baseline and found 53 new paths, most of them duplicates. The genuinely new material was merged: **20 Linear Algebra questions** from `sheet 3 with answer.pdf` (15 MCQ + 5 T/F, with answers), **7 Database questions** plus new `SELECT`/`INSERT`/`UPDATE`/`DELETE`, `GROUP BY`/`HAVING`, and `JOIN` sections from `DB LEC 7 - Physical Model -SQL (DML).pdf`, **8 Web questions** plus objects/arrays/`this`/`typeof` sections from `web Programming js_part 2.pdf`, and a **complete new Web chapter 5 — PHP and Server-Side Scripting** from `web Development PHP.pdf` (11 sections, 16 questions, 10 flashcards, 2 worked examples). Worked examples grew 79 → **84** with the University DDL/DML script, the PHP form/upload examples, two Microprocessor traces from `Assignment3_Simple.pdf`, and a 2×2 inverse from the Linear Algebra sheet. Questions-only banks without answer keys were **not** imported, because answers would have to be fabricated.
- **LP chapters 4–7 and source audit (2026-12-23):** Logical Programming now follows the 7-chapter lecture order from the full study summary. Added **4 chapters** — *Lists, Recursion, and Input/Output in Prolog*, *Arithmetic, Control Structures, and Data Handling in Prolog*, *Knowledge Representation, Expert Systems, and Applications of Logic Programming*, and *Applications and Advanced Features of Logic Programming* — each with a complete English summary, matching Arabic `summaryAr`, key terms, hints, flashcards and worked examples (Prolog code + bilingual solutions). Added **100 questions** to LP (32 authored base questions + 68 from the official Q&A chapters, with English explanations, duplicates excluded by token-Jaccard dedupe): LP **379 → 479 questions, 3 → 7 chapters, 26 → 66 cards**; overall **1364 → 1466**. Re-audited the Six Sigma essay Q&A against QA chapter 3: added the certification path and the five key Six Sigma principles plus **2 new QA questions** (QA 146 → 148). The Linear Algebra `Matrial-6.pdf` subspace/span/rank sheets were re-checked and are already covered by LA chapter 2 (§7–8, §11).
- **Logical Programming chapter 7 removed (2026-12-24):** At the user's request, Chapter 7 — *Applications and Advanced Features of Logic Programming* — was deleted in full, including its English/Arabic summaries, 31 questions (8 base + 23 bank), 10 flashcards and 2 worked examples. LP is now **6 chapters / 448 questions / 56 cards**; overall **1504 → 1473 questions, 36 → 35 chapters, 316 → 306 cards, 94 → 92 worked examples**. No `lp-c7` IDs or `logical-programming/c7` references remain (a Datalog question in c1 and a ProbLog mention in c6 belong to those chapters and were kept).
- **Linear Algebra chapter 4 and sheet audit (2026-12-24, revised same day):** Compared the full `linear algebra sheet` (Dr. Abeer Zidan, 35 pp.: 6 summary chapters + MCQ/T-F/problem banks) against the platform. Chapters 1–3 (linear equations, matrix algebra/subspaces, determinants) were already covered in depth. Added the missing **Chapter 4 — Eigenvalues, Eigenvectors and Orthogonality** (characteristic equation, diagonalization, inner product/projection, Gram–Schmidt) in sheet order, with a complete English summary, matching Arabic `summaryAr`, key terms, formulas, Arabic hints, 10 flashcards, 2 bilingual worked examples, and **38 questions** (16 authored base + 22 sheet bank, English explanations, token-Jaccard dedupe clean). The sheet's *Series and Power Series* (Ch. 5) and *Fourier Series* (Ch. 6) chapters were briefly added and then **removed the same day at the user's request after confirmation they are not in the exam**, including all their summaries, Arabic explanations, questions, flashcards and examples, so no Power/Fourier Series content remains on the platform. Net effect: LA **115 → 153 questions, 3 → 4 chapters, 28 → 38 cards**; overall **1466 → 1504 questions, 35 → 36 chapters, 306 → 316 cards, 92 → 94 worked examples**. One sheet error was corrected rather than copied: eigenvectors of distinct eigenvalues are linearly independent in general and orthogonal only for symmetric matrices.
- **Logical Programming question bank replaced from course folder only (2026-12-26):** removed the former 448-question LP pool (79 authored + 324 `Prolog_Solved.pdf` + 45 existing sheet-derived questions) and rebuilt from the user's LP folder chapters 1–6 only: **120 Sheet MCQs**, **47 Full Summary True/False** (Appendix B, chapter 7 statements excluded), **30 past-exam MCQs merged into matching Sheet MCQs**, **5 unique past-exam True/False** (the 6th duplicate merged into Appendix B), and **10 written/essay questions with model answers** (Written Q1–Q10). Excluded Chapter 7 entirely. LP is now **6 chapters / 182 questions** (120 MCQ + 52 T/F + 10 essay); overall **1207 questions**. Added `essay` question support (badge, model-answer reveal, self-assessment, results/review) and kept practice resume working across mixed MCQ/TF/essay queues.
- **Linear Algebra section sheets imported (2026-12-29):** audited all Linear Algebra section PDFs/PPTX in `Sections/` against the existing 153 questions and added **112 missing questions** to `src/data/linear-algebra-sections.ts` (merged by `withExtras` in `src/data/subjects.ts`): Sec1 sheet (5 worked problems + 8 MCQs), Sec2 sheet (3 worked problems + 1 transformation-matrix MCQ + 2 consistency MCQs), Dr. Abeer Zidan's `sheet.pdf` Chapters 1–4 only (only missing MCQs/T-F from Chapters 1–4 and Exercises Q1–44, worked Problems 1–15 with P4/P9 merged as one duplicate, and p.35 Q1–23 except duplicate Q15 and incomplete Q12), Matrial 1-3 (worked systems, backward solutions, matrix arithmetic/transpose), Matrial 4-5 (linear combinations, inverses, singular matrix) and Matrial 6 (subspaces, basis of null space, rank/dimension). Martina's revision PPTX duplicated sheet.pdf questions, and Sec3/sheet 3 was already imported, so those were not duplicated. Every worked problem is an `essay` question with a verified English model solution. Source errors/contradictions were corrected with notes (sheet P1 x=19/10, P2 independence, P7 x=29/4, P11 column-space basis of all 3 columns, P12 x=0.4; Matrial 1-3 homogeneous system has w=0 solution t(0,−1,1,0)); incomplete sheet p.35 Q12 and source-error/conflicting items (the false "distinct eigenvectors always orthogonal" MCQ and the x₁+x₂=0 plane T/F) were skipped. Ch. 5 Series and Ch. 6 Fourier content (including p.35 Q24–28 and Exercises Q45+) were excluded. LA **153 → 265 questions**; overall **1207 → 1319**, with no duplicate IDs or prompts and the existing 153 questions untouched.
- **Linear Algebra duplicate cleanup (2026-12-29):** after a full ID/prompt/concept audit of all 265 Linear Algebra questions, removed **44 duplicates** — 33 from the pre-existing pool (10 base + 23 bank questions) and 11 from the new section import — while keeping distinct concrete exercises with different matrices/vectors. Conceptual duplicates removed include repeated definitions/facts (linear combination, span R², det↔invertibility, row-operation effects, transpose of a product, rank–nullity, null-space basics, eigenvalue/diagonalization facts, etc.). LA is now **120 existing + 101 section = 221 questions** (c1 73, c2 69, c3 37, c4 42), 38 cards, 4 chapters; overall **1275 questions**. No duplicate IDs/prompts remain.
- **Arabic math direction/alignment fix (2026-12-29):** the Markdown renderer now runs a `rehype` bidi pass (`rehypeBidi` in `src/components/ui.tsx`, helper `src/lib/bidi.ts`) on Arabic summaries and worked-example solutions: purely Latin/math blocks (e.g. `R2 ← R2 − 3R1:`) are marked `dir="ltr"` and left-aligned with their punctuation on the correct side, while Latin/math runs inside RTL Arabic prose are wrapped in Unicode LTR isolates (with non-breaking spaces inside each run so formulas don't split across bidi lines). Arabic example captions, Arabic hints, and quiz hints use the same isolation helper. This fixes the reversed/misaligned row-operation examples and all similar mixed Arabic/math lines across the Linear Algebra explanations/examples.
- **UI redesign:** warm paper background, vermilion/orange primary, permanent ink sidebar, Space Grotesk + Manrope + IBM Plex Sans Arabic + JetBrains Mono, refreshed hero panel, subject cards, chapter header, dark mode, and code blocks.
- **Arabic RTL fix:** `.study-prose` now uses `text-align: start`, with dedicated `[dir="rtl"]` rules, an Arabic font stack, and isolated inline code so mixed Arabic/English explanations align correctly.
- **Source-files UI removed:** the old Resources section on the subject page and the per-question source chip in the quiz are gone.
- **Analytics:** Google Tag Manager container **`GTM-N5RDNWJH`** is installed in `index.html` (head script + noscript fallback) and owns the initial page_view; SPA page_views and app events go through the hidden `analytics-bridge.html` iframe (see the GA4 analytics bullet above), so no GTM UI custom-event tags are needed. A small pre-GTM script also moves a `gtm_debug` parameter out of the hash so GTM Preview / Tag Assistant can connect to hash URLs.
- Content extraction pipeline: `tools/extract.py`.
  - 140 / 172 files extracted.
  - 21 files need vision/OCR.
  - 10 media files skipped.
  - 7 exact duplicates detected.
  - Report: `content/REPORT.md`; inventory: `content/inventory.json`; raw text: `content/raw/`.
- Automated tests (all pass, zero console errors):
  - `tools/smoke.mjs` — routing, quiz flow, search, progress.
  - `tools/qa2.mjs` — language toggle, dark mode, flashcards flip, tools, mobile.
  - `tools/pwa-test.mjs` — verifies online-only behavior: no service worker registration/control, no Cache Storage, no registerSW/manifest, self-destructing `sw.js`, network reload.
  - `tools/ds-test.mjs` — Data Structures subject end to end.
  - `tools/all-subjects-test.mjs` — all 7 subjects: pages, chapter counts, quiz start/answer/feedback, flashcard counts, totals.
  - `tools/bilingual-test.mjs` — Arabic/English explanations, examples tab, language toggle, English quiz prompts.
  - `tools/quiz-resume-test.mjs` — practice resume persistence across reloads including essay self-marking: Q101/Q150/Q151 boundaries, Start over, exam-mode isolation, per-chapter sessions, Reset progress.
  - `tools/language-parity-test.mjs` — Arabic summaries must match English structure (headings, tables, code fences, ≥70% Arabic word ratio, example captions/solutions).
  - `tools/rtl-test.mjs` — Arabic explanation renders RTL with right-aligned headings and table headers, no escaped-character artefacts.
  - `tools/verify-live.mjs` — checks the deployed GitHub Pages site (1275 total, Data Structures chapter/quiz).

### In progress

- Nothing broken. All requested content and features are complete and deployed.

### Next steps (optional polish)

0. **Depth pass is complete for all seven subjects.** Optional next: add 1–2 more worked examples per chapter and re-check imported-bank explanations (most are still the generic `The correct answer is **X**.`).

1. **Exam dates:** waiting for the real exam timetable from the user. When it arrives, re-enable `ExamCountdown` on Home and prefill the dates.
2. **More past-exam questions:** the remaining scanned files are lecture summaries, not question banks:
   - `DataBase/Exams/DataBase Sheet.pdf` (32 pages) — chapter summary.
   - `Microprocessor&Assembly/شرح وملخصات/Sheet.pdf` (24 pages) — chapter summaries.
   - `QA&AC/Exmas/sheet Quality assurance and control_.pdf` (24 pages) — summary notes.
   They can enrich chapter summaries but contain no MCQs.
3. **Database answers:** the sheet is a summary, not an answer key. Answers were checked against the lecture mapping rules and SQL semantics, but a marked key would still be ideal.
4. Optional: code-split the bundle (single large chunk; not required).
5. **When new material arrives:** drop it in the subject folder, run `tools/extract.py` (and `tools/ocr.py` if scanned), dedupe against `src/data/*.ts`, then add the new questions plus the chapter's `summaryAr` and `examples` in `src/data/enrichment/`.

---

## 4. File map

```
exam-platform/
├── index.html                  # online-only cleanup, fonts, theme color
├── vite.config.ts              # base './', React + Tailwind (no PWA)
├── public/
│   ├── icon.svg                # app icon source
│   ├── icon-192.png
│   ├── icon-512.png
│   ├── icon-maskable-512.png
│   ├── apple-touch-icon.png
│   └── sw.js                   # self-destructing cleanup worker (no offline cache)
├── .github/workflows/
│   └── deploy.yml              # GitHub Pages build + deploy
├── tools/
│   ├── extract.py              # content extraction pipeline
│   ├── ocr.py                  # RapidOCR for scanned PDFs/images
│   ├── ocr-scans.sh            # batch OCR of the scanned exams
│   ├── smoke.mjs               # core app smoke test
│   ├── qa2.mjs                 # UI interactions test
│   ├── pwa-test.mjs            # online-only / no service worker test
│   ├── ds-test.mjs             # Data Structures test
│   ├── all-subjects-test.mjs   # all 7 subjects end-to-end test
│   ├── bilingual-test.mjs      # AR/EN explanations + examples test
│   └── verify-live.mjs         # deployed-site check
├── content/
│   ├── inventory.json
│   ├── REPORT.md
│   ├── raw/                    # extracted text, by subject
│   └── ocr/                    # OCR output (git-ignored)
└── src/
    ├── main.tsx
    ├── index.css               # design tokens, prose, flashcards, animations
    ├── types.ts
    ├── i18n.tsx
    ├── App.tsx                 # providers + HashRouter routes
    ├── lib/
    │   ├── theme.tsx
    │   └── progress.tsx
    ├── data/
    │   ├── database.ts
    │   ├── data-structure.ts
    │   ├── data-structure-lectures.ts   # 8 lecture-aligned DS chapters
    │   ├── extra-questions.ts           # deduplicated bank additions
    │   ├── linear-algebra.ts
    │   ├── logical-programming.ts
    │   ├── microprocessor.ts
    │   ├── qa-ac.ts
    │   ├── web.ts
    │   └── subjects.ts         # registry + helpers
    ├── data/enrichment/        # Arabic summaries + worked examples
    │   ├── index.ts            # keyed by subjectId/chapterId
    │   ├── database.ts
    │   ├── data-structure.ts
    │   ├── data-structure-lectures.ts   # summaries/examples for the 8 DS lectures
    │   ├── linear-algebra.ts
    │   ├── logical-programming.ts
    │   ├── microprocessor.ts
    │   ├── qa-ac.ts
    │   └── web.ts
    ├── components/
    │   ├── ui.tsx
    │   ├── Layout.tsx
    │   ├── SubjectCard.tsx
    │   ├── ExamCountdown.tsx
    │   └── tools.tsx
    └── pages/
        ├── Home.tsx
        ├── SubjectsPage.tsx
        ├── SubjectPage.tsx
        ├── ChapterPage.tsx
        ├── QuizPage.tsx
        ├── FlashcardsPage.tsx
        ├── ToolsPage.tsx
        ├── SearchPage.tsx
        └── ProgressPage.tsx
```

---

## 5. How to run

```bash
cd "/mnt/e53a0a0f-0a79-45e9-98ae-714e69243bd0/Study Notes/College/Level 2/First semester/exam-platform"
npm run dev        # development
npm run build      # production build (tsc + vite, no PWA)
npm run preview    # preview the production build on :4173
```

Tests (preview server must be running on :4173):

```bash
node tools/smoke.mjs
node tools/qa2.mjs
node tools/pwa-test.mjs
node tools/ds-test.mjs
node tools/all-subjects-test.mjs
node tools/bilingual-test.mjs
node tools/verify-live.mjs
```

Content extraction (if sources change):

```bash
python3 tools/extract.py \
  "/mnt/e53a0a0f-0a79-45e9-98ae-714e69243bd0/Study Notes/College/Level 2/First semester" \
  "/mnt/e53a0a0f-0a79-45e9-98ae-714e69243bd0/Study Notes/College/Level 2/First semester/exam-platform/content"
```

For DOCX/PPTX, use the project venv:

```bash
./.venv/bin/python tools/extract.py "<source>" "<project>/content"
```

OCR a scanned PDF or image (RapidOCR is installed in `.venv`):

```bash
./.venv/bin/python tools/ocr.py "<input.pdf|image>" "content/ocr/<name>.txt" --dpi 180
```

Deploy: push to `main`. GitHub Actions builds and publishes `dist/` to Pages.

```bash
git add -A && git commit -m "update" && git push
gh run watch
```

---

## 6. Content model cheat-sheet

`src/types.ts`:

- `Subject` → `chapters[]`, `resources?`
- `Chapter` → `summary` (markdown), `keyTerms[]`, `formulas[]`, `hintsAr[]`, `questions[]`, `flashcards[]`
- `Question` → `type: 'mcq' | 'tf'`, `prompt`, `options[]`, `answer` (index), `explanation`, `difficulty`, `source?`, `hintAr?`
- `Flashcard` → `front`, `back`

IDs must be unique across the whole app (search and progress key on them). Use a subject/chapter prefix, e.g. `ds-overview-q1`, `ds-stacks-q12`, `qa-c1-f1`.

**Important:** avoid backticks inside the `summary` template literal; use bold text or quotes instead. Use `\\` for a literal backslash in ASCII drawings.

---

## 7. Known issues / notes

- **Remaining scans are summaries, not question banks** (Database sheet, Microprocessor sheet, QA sheet). OCR output is in `content/ocr/` (git-ignored). Full list in `content/REPORT.md`.
- The **DB Answers** PDF does not expose marked answers in extracted text. Database answers were derived from the course content, checked against the lecture mapping rules (including the 1:1 mandatory/optional rule) and explained.
- Exam dates are **not available yet**; the countdown was removed from Home until the timetable is supplied.
- Bundle is one large JS chunk; code-splitting is optional. The site is intentionally online-only (no service worker / offline cache).
- Source questions sometimes contain typos; explanations note the correct form.
- `tools/all-subjects-test.mjs` assumes the Arabic UI labels for the practice button (`وضع التدريب`) and the check button (`تحقق من الإجابة`), which requires a fresh browser profile (no saved practice session, otherwise the practice card becomes `كمل التدريب`).

---

## 8. Resume instructions (new session / new model)

1. Read this file.
2. Read `src/types.ts`, `src/data/subjects.ts`, and any subject file (style reference).
3. Continue with **Next steps** above.
4. Keep the rules: English content, bilingual UI, Arabic hints, no videos, online-only fresh loading (no PWA/offline cache).
5. Do not re-run extraction unless sources changed; use `content/raw/` directly.
6. If an internet drop or model switch happens: the files on disk are the source of truth. Nothing is lost.
7. OCR is already done for the question-bearing Data Structures scans; do not re-run it unless new scans arrive.
