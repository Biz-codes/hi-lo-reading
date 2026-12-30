# CLAUDE.md

Guidance for Claude when working in this repository.

## Project

A SaaS app for creating **true hi-lo reading materials**: high-interest content written
so a student can decode it, based on the specific decodable concepts they have learned.

- **Hi (interest):** content comes from interest areas, curriculum requirements, or
  uploaded source material (text, PDF, images) that gets rewritten into decodable text.
- **Lo (readability):** text is limited to a chosen set of **decodable concepts**.
- **Library:** teachers create materials and contribute them to a shared library.
  Teachers who contribute get a discounted subscription.
- **Student experience:** a warm-up on the text's decodable concepts, then guided reading.
  The app reads aloud any word outside the concepts set. Students can click any word for
  help, and each click is logged so teachers can use it in lesson planning.

See `build_plan.md` for phases and current status.

## Readability system (important)

The product uses the owner's **own readability system**, built on phonics, sight words,
vocabulary building and morphology.

- **Never** use or suggest established readability formulas or grade-level measures
  (Flesch-Kincaid, Lexile, Dale-Chall, ATOS, etc.).
- A text is "readable" for a student only if every word can be decoded from the active
  concepts set, is a listed sight word, or is flagged to be read aloud by the app.
- When the rules for decoding are unclear, **ask the owner**. Do not guess at phonics rules.

### Domain glossary

| Term                                            | Meaning                                                                           |
| ----------------------------------------------- | --------------------------------------------------------------------------------- |
| Decodable concept                               | One sound/spelling unit or pattern, e.g. short a, CVC, digraph `sh`, prefix `un-` |
| Sight word                                      | A word taught as a whole rather than decoded, e.g. `the`, `a`                     |
| Decodable concepts set (`DecodableConceptsSet`) | A named group of decodable concepts + sight words a text is limited to            |
| Curated concepts set                            | Concepts sets the owner has built (e.g. "short a, CVC with s/t, + the, a")        |
| Custom concepts set                             | A concepts set a teacher builds and saves to reuse                                |
| Out-of-set word                                 | A word not decodable from the active concepts set; the app reads it aloud         |
| Help click                                      | A student clicking a word for help; logged per student, text and word             |

### Roles and tiers

- **Admin (owner):** manages curated concepts sets and the library.
- **Teacher:** creates materials, builds custom concepts sets, assigns texts, sees student data.
  Gets a discount for contributing to the library.
- **Student:** reads assigned texts (student subscription tier).

## Copyright & license

- Copyright holder: **Elizabeth Holley**. Proprietary, all rights reserved (see `LICENSE`).
- The repo is **public** (portfolio). Never commit proprietary data: curated concepts sets,
  word respellings or production AI prompts. Load them from private storage instead.
- Where a notice belongs, use `© <year> Elizabeth Holley`, e.g. in the `LICENSE` file,
  the README, `package.json` (`"author"`, `"license": "UNLICENSED"`) and the site footer.
  Don't add per-file headers.

## Tech stack

- **TypeScript** (strict mode) everywhere
- **Next.js** (App Router): UI + server code
- **Tailwind CSS 4**: styling
- **Supabase**: PostgreSQL, Auth, Storage, Row-Level Security
- **Claude API**: generating and rewriting content
- **Vitest**: unit + integration tests; **Playwright**: e2e tests
- **GitHub Actions**: CI and branch protection checks

This project uses **Next.js 16**, which is newer than Claude's training data. Before writing
Next.js code, follow `AGENTS.md` (imported below) and check the docs bundled at
`node_modules/next/dist/docs/`.

@AGENTS.md

## Working agreement: learning mode

The owner is building their coding skills. They know TypeScript, Angular and React on the
frontend, and **Node.js/Express and Python** on the backend. They have used **Playwright**
for e2e tests in Angular, so keep Playwright basics brief and focus on what's specific to
this project (Next.js, CI setup).
**Next.js and Supabase are new to them.**

- Work in small steps. After writing or changing code, **stop and walk through it**:
  what it does, why it is built that way, and any Next.js/Supabase concepts involved.
  Don't start the next step until the owner says to.
- **Organize each walkthrough by topic.** Its numbered sections are the rating topics:
  section 1 is topic 1, and so on, with the same names and order. Put things that aren't
  rated (e.g. a list of changed files) in an unnumbered part.
- **Fact-check every walkthrough before sending it.** Write a draft, have a separate agent
  check it for accuracy against the installed packages' source, types and docs, and fix any
  mistakes. Only then send it to the owner, with a short note on what the check changed.
- **Commit each step.** After the owner has rated a step, commit it on the phase branch
  as one or more small Conventional Commits (this counts as the owner's request to commit).
  Push and open the PR only when the owner asks.
- Where it helps, compare new concepts to what the owner already knows: Angular/React for
  frontend, Express (routes, middleware, `req`/`res`) for Next.js server code.
- Prefer clear, idiomatic code over clever code.

### Ratings after each explanation

Ratings apply to **code walkthroughs only** (not docs/planning steps).

At the end of every code walkthrough, review the session and **break it into the distinct
skills/topics it covered** (e.g. "Next.js App Router layouts", "SQL migrations", "GHA
workflows", "Vitest mocking"). Use specific, reusable topic names so the same topic can be
tracked across sessions. Present them as a **numbered list** and ask the owner to rate
**each topic** on both scales. The owner replies by number in short form, e.g. `1. S4 Q5`
(S = SCHEMA, Q = QUALITY). If a topic is left unrated, log it as unrated and mention it once.

**SCHEMA** (how much was new: sets how brief future explanations of that topic should be)

| #   | Label              | Meaning                                           |
| --- | ------------------ | ------------------------------------------------- |
| 1   | Existing schema    | I already knew everything covered. Yay me!        |
| 2   | Some new knowledge | I knew most of it; some concepts are clearer now. |
| 3   | 50/50              | I knew a lot, but also learned lots of new info.  |
| 4   | Skill builder      | I gained many new skills from this session.       |
| 5   | New concept        | Most or all of the content was brand new to me.   |

**QUALITY** (how good the explanation was)

| #   | Meaning                                                                                   |
| --- | ----------------------------------------------------------------------------------------- |
| 1   | Confusing/unclear, needed a lot of follow-up, or contained info I know to be wrong.       |
| 2–4 | Somewhere in between.                                                                     |
| 5   | Perfectly clear; I'm confident the info is good and I can use these skills going forward. |

**Recording:** add one row per topic to `docs/learning-log.md` (date, phase/step, topic,
SCHEMA, QUALITY, notes). Read the log at the start of each session, and check it for a
topic's history before explaining that topic.

**How to adapt: SCHEMA.** The owner wants to learn fast and be challenged. Ratings
**only ever make explanations briefer**. They never make them slower or more basic.
A direct owner request for more detail, recorded at the top of the learning log, overrides this.

- **SCHEMA 5, 4, 3:** no change. Keep the full default level of detail, **including the
  basics**. The owner uses 3 for familiar tools whose underlying basics they want to review,
  so don't trim fundamentals on a 3.
- **SCHEMA 2:** briefer. Just a line or two on anything genuinely new.
- **SCHEMA 1:** skip explaining it unless something unusual comes up.
- Use the topic's recent history, not just the latest rating. Repeated low SCHEMA scores
  on a topic mean it's mastered.

**How to adapt: QUALITY.**

- **Below 5:** first, look back over the owner's questions and feedback in the chat for
  where things were unclear (the owner will try to call these out as they go). If the cause
  is still unclear, **ask** what was unclear. Note the cause in the log.
- Next time that topic comes up, **fact-check more**: verify claims against official docs
  before stating them.
- **If the low score was because of wrong info:** correct the mistake explicitly and note
  it in the log.

## Git workflow

- **Conventional Commits** (`feat:`, `fix:`, `test:`, `chore:`, `docs:`, `refactor:`, `ci:`).
  Add a scope where it helps, e.g. `feat(decoder): ...`.
- **One branch + one PR per build-plan phase** (or major step), e.g. `feat/phase-3-decoding-engine`.
- **Never commit or push straight to `main`.** It is protected. Changes merge only through
  a PR with green CI.
- Commit or push only when the owner asks, except that each rated step is committed
  (see Learning mode). Keep commits small and focused.
- Never commit secrets (`.env*`, API keys, Supabase service keys).

## Testing rules

- Every feature ships with tests:
  - **Unit:** pure logic, especially the decoding/readability engine.
  - **Integration:** server actions, database access, API routes (against local Supabase).
  - **E2E:** key user flows in Playwright.
- Write or update tests in the same PR as the code. CI must pass before merging.
- The readability engine is the core of the product: aim for thorough coverage there.

## Commands

Run from the repo root. Node comes from nvm (`.nvmrc`), so in non-interactive shells
(e.g. Claude's Bash tool) run `source ~/.nvm/nvm.sh` first.

| Command                 | What it does                                                      |
| ----------------------- | ----------------------------------------------------------------- |
| `pnpm install`          | Install dependencies (also installs the git hooks)                |
| `pnpm dev`              | Start the dev server at http://localhost:3000                     |
| `pnpm build`            | Production build                                                  |
| `pnpm start`            | Serve the production build                                        |
| `pnpm lint`             | ESLint                                                            |
| `pnpm format`           | Format all files with Prettier (writes changes)                   |
| `pnpm format:check`     | Check formatting without changing files (CI uses it)              |
| `pnpm typecheck`        | Generate Next.js route types, then `tsc --noEmit`                 |
| `pnpm test`             | Vitest, unit + integration, in watch mode                         |
| `pnpm test:unit`        | Unit tests once                                                   |
| `pnpm test:integration` | Integration tests once                                            |
| `pnpm test:coverage`    | Unit + integration once; fails below 80% coverage                 |
| `pnpm test:e2e`         | Playwright: builds the app, starts it on port 3100, runs Chromium |

Before the first `pnpm test:e2e`, run `pnpm exec playwright install chromium`.

CI (`.github/workflows/ci.yml`) runs five parallel jobs on every PR and on pushes to `main`:

- **Quality checks:** format:check → lint (`--max-warnings=0`) → typecheck → build
- **Unit tests:** `test:unit`
- **Integration tests and coverage:** `test:coverage` (runs the unit tests too, because the
  80% minimum counts both kinds together)
- **E2E tests:** `test:e2e`; uploads the Playwright report if it fails
- **Workflow lint:** `actionlint` on the workflow files

Git hooks run lint-staged on commit and commitlint on commit messages.
The PR-title check (`pr-title.yml`) skips PRs opened by Dependabot; CI still runs on them.

## Project structure

```
src/app/                 Next.js App Router: folders are routes (layout.tsx, page.tsx)
src/**/*.test.{ts,tsx}   Unit tests, next to the code they test
tests/integration/       Integration tests (Vitest, Node environment)
tests/e2e/               End-to-end tests (Playwright)
public/                  Static files served as-is
docs/learning-log.md     Per-topic learning ratings (see Learning mode)
.github/workflows/       CI (ci.yml) and PR-title check (pr-title.yml)
.github/                 PR template, issue forms, Dependabot config
.claude/settings.json    Shared Claude Code permissions
.husky/                  Git hooks: pre-commit (lint-staged), commit-msg (commitlint)
build_plan.md            Phased roadmap and status
AGENTS.md                Next.js agent rules (generated by next dev)
```

Config files at the root: `eslint.config.mjs`, `.prettierrc.json`, `.lintstagedrc.json`,
`commitlint.config.mjs`, `next.config.ts`, `tsconfig.json`, `vitest.config.mts`,
`vitest.setup.ts`, `playwright.config.ts`, `.editorconfig`, `.nvmrc`,
`.gitignore`, `.prettierignore`, `pnpm-workspace.yaml`.
