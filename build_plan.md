# Build Plan

Each phase is **one branch → one PR → merged to `main` with green CI**.
Large phases may be split into several PRs; note that in the phase when it happens.
Check boxes off as work merges.

## Current status

_Last updated 2026-12-29._

- **Done:** Phase 0, and Phase 1 including its Dependabot follow-up.
- **In progress:** Phase 2, steps 1–5 done on branch `test/phase-2-test-harness` (local commits,
  not pushed yet). Next is step 6 (CI). Begin with its [handoff notes](#phase-2-handoff-notes).

## How every phase works

1. Create a branch from up-to-date `main`: `<type>/phase-<n>-<short-name>`
   (e.g. `feat/phase-3-decoding-engine`, `ci/phase-1-scaffold`).
2. Work in small steps, using Conventional Commits. Do a code walkthrough + per-topic
   ratings after each step (see `CLAUDE.md` → Learning mode).
3. Open a PR, filling in the PR template. CI must pass.
4. Squash-merge. The PR title becomes the commit on `main`, so it must be a valid
   Conventional Commit (CI checks this).

### Definition of done (every phase)

- [ ] Unit / integration / e2e tests added for the new behavior, all green in CI
- [ ] Lint, type check and build pass
- [ ] `CLAUDE.md` updated if commands, structure or conventions changed
- [ ] `build_plan.md` checkboxes updated
- [ ] Learning-log ratings recorded for the phase's walkthroughs

---

## Phase 0: Tooling & GitHub remote

Branch: none (sets up the repo itself).

- [x] Install Node.js LTS via `nvm` (per-user, in `~/.nvm`) and pnpm
- [x] Docker Desktop available (needed later for local Supabase)
- [x] `gh auth login` (account: `Biz-codes`)
- [x] Repo git identity: `Elizabeth Holley <72680779+Biz-codes@users.noreply.github.com>`
      (GitHub no-reply address, so commits link to the profile without exposing an email)
- [x] Initial commits on `main`: project docs, conventions, proprietary `LICENSE`
      (the only direct commits to `main`; everything after goes through PRs)
- [x] Create the **public** GitHub repo with `gh repo create` and push `main`
- [x] Repo settings: squash-merge only (PR title → commit message), auto-delete merged
      branches, secret scanning + push protection, Dependabot alerts
- [x] Branch ruleset on `main`: require a PR (0 approvals, since solo authors can't approve
      their own PRs), block force-pushes and deletion, require linear history and conversation
      resolution, no bypass (required status checks are added in Phase 1 once CI exists)

## Phase 1: Project scaffold & CI

Branch: `ci/phase-1-scaffold`

- [x] `create-next-app`: TypeScript (strict), App Router, ESLint, `src/` dir
- [x] Prettier + ESLint config; `.editorconfig`; `.nvmrc` / `engines` pinned
- [x] Husky + lint-staged (format/lint staged files on commit)
- [x] commitlint (Conventional Commits enforced on every local commit)
- [x] GitHub Actions `ci.yml`: install → format check → lint → type check → build, on every PR
      and on pushes to `main`
- [x] GitHub Actions PR-title check (Conventional Commit format)
- [x] PR template + issue templates; Dependabot for npm + GitHub Actions
- [x] Add CI jobs as **required status checks** in branch protection
- [x] `package.json`: `"author": "Elizabeth Holley"`, `"license": "UNLICENSED"`
- [x] Fill in `CLAUDE.md` → Commands and Project structure

Follow-up (PR #5, `ci/dependabot-pr-checks`):

- [x] PR-title check skips Dependabot PRs, whose titles break the case and length rules
- [x] Dependabot ignores TypeScript `>=6.1.0`, which typescript-eslint doesn't support
- [ ] Later, not blocking: remove that ignore rule once typescript-eslint supports TypeScript 7.
      Until then, expect Dependabot to offer 6.0.x; judge that PR on its CI result.

## Phase 2: Test harness

Branch: `test/phase-2-test-harness`

- [x] Vitest + React Testing Library for unit/component tests
- [x] Vitest integration-test project (separate config/folder; will run against local Supabase)
- [x] Playwright for e2e (runs against a production build in CI)
- [x] One example test of each kind, so the pattern is clear
- [x] Coverage reporting with an 80% minimum threshold (`pnpm test:coverage`)
- [ ] Coverage threshold enforced in CI
- [ ] CI: separate `unit`, `integration`, `e2e` jobs, all required checks
- [ ] CI: lint the workflow files with `actionlint` (confirmed by the owner)

### Phase 2 handoff notes

**Steps** (one at a time, each followed by a walkthrough and ratings):

1. ~~Create the branch from up-to-date `main`.~~ Done. `main` couldn't be fetched at the time
   (no GitHub access), so check the branch is based on the latest `origin/main` before pushing.
2. ~~Unit/component: Vitest + React Testing Library, with one example.~~ Done.
3. ~~Integration: a Vitest project in the Node environment, testing a health-check route.~~ Done.
4. ~~E2E: Playwright against a production build.~~ Done.
5. ~~Coverage reporting and threshold.~~ Done.
6. **Next:** CI jobs, `actionlint`, docs and PR. Add the new required checks to the ruleset once
   they have run on the PR, with the owner's OK.

**Decisions made:** 80% coverage on lines, statements, functions and branches; Chromium only
(consider WebKit for iPads in Phase 10); a "Hi-Lo Reading" placeholder home page; add `actionlint`.

**What exists now**

| Command                 | What it does                                                               |
| ----------------------- | -------------------------------------------------------------------------- |
| `pnpm test`             | Vitest, both projects, watch mode in a terminal                            |
| `pnpm test:unit`        | Vitest `unit` project once (jsdom, `src/**/*.test.{ts,tsx}`)               |
| `pnpm test:integration` | Vitest `integration` project once (Node, `tests/integration/**/*.test.ts`) |
| `pnpm test:coverage`    | Both Vitest projects once with coverage; fails below 80%                   |
| `pnpm test:e2e`         | Playwright (`tests/e2e/`): builds, starts on port 3100, runs Chromium      |

- Config: `vitest.config.mts` (projects + coverage), `vitest.setup.ts` (jest-dom, RTL cleanup),
  `playwright.config.ts`.
- Examples: `src/app/page.test.tsx` (unit), `tests/integration/health.test.ts` (calls
  `GET /api/health` directly, mocking `connection()` from `next/server`), `tests/e2e/home.spec.ts`
  (home page + `/api/health` over HTTP).
- Fonts come from the `geist` package (`next/font/local`), so builds no longer need Google Fonts.
- ESLint ignores `playwright-report/`, `test-results/` and `coverage/`.

**Step 6 to-do**

- **Open decision: where CI enforces coverage.** The threshold needs unit and integration tests
  measured together (unit alone ≈ 33%, integration alone ≈ 67%, both fail at 80%).
  - **A (recommended):** the `integration` job runs `pnpm test:coverage` (all Vitest tests);
    the `unit` job runs `pnpm test:unit` without coverage for a fast signal. Name the step clearly,
    since "integration" then also enforces coverage.
  - **B:** `unit` and `integration` jobs save blob reports as artifacts; a fourth `coverage` job
    merges them with `vitest --merge-reports --coverage`. Cleaner, but more YAML and another check.
- `e2e` job: `pnpm exec playwright install --with-deps chromium`, then `pnpm test:e2e`
  (`webServer` builds the app itself). `CI` turns on retries, `forbidOnly`, traces on retry and the
  `github` reporter. Upload `playwright-report/` as an artifact (e.g. only on failure); the repo
  is public, so reports are too.
- `actionlint` job for `.github/workflows/*.yml`.
- Update `CLAUDE.md`: the Commands table (the test scripts above), Project structure
  (`tests/integration/`, `tests/e2e/`, the new config files) and the CI description.
- Open the PR, then add `unit`, `integration`, `e2e` and `actionlint` as required checks
  (with the owner's OK).

**Gotchas found**

- Vitest can't render async Server Components, so test those with Playwright.
- Route handlers that call `connection()`, `cookies()` or `headers()` throw outside a Next request.
  In integration tests, mock them with `vi.mock` (`next/server`, `next/headers`).
- Importing the root layout in Vitest fails (`next/font/local`), so it's excluded from coverage.
- Tailwind v4 puts its CSS in cascade layers; unlayered global CSS overrides utilities. Put
  custom global CSS in `@layer base`.
- Cache Components keeps previous pages hidden in the DOM. Use `getByRole` or
  `.filter({ visible: true })` in Playwright, not bare CSS locators.
- `actionlint` doesn't check `dependabot.yml` or property names under `github.event`.
- The repo is public, so uploaded CI reports are too. Use made-up test data only.

## Phase 3: Decoding engine (the owner's readability system)

Branch: `feat/phase-3-decoding-engine`

Pure TypeScript with no UI or database, which makes it ideal for test-driven development.
**No established readability formulas or grade levels.** The rules come from the owner;
ask, don't guess.

- [ ] Work session with the owner: define the decodable concept model (sound/letter
      correspondences, syllable/word patterns like CVC, sight words, prefixes/suffixes/roots)
- [ ] Types: `DecodableConcept`, `DecodableConceptsSet`, sight words, morphemes
- [ ] Word-to-sound mapping uses **phonics/dictionary respelling** (e.g. `/b/`, `/sh/`, `/ě/`):
      define the full respelling symbol set with the owner, and how each word's respelling
      lines up with its spelling (e.g. `ship` → `sh`=/sh/, `i`=/ĭ/, `p`=/p/)
- [ ] Decide where word respellings come from (see Open decisions)
- [ ] `analyzeWord(word, set)`: decodable (and by which concepts) / sight word / out-of-set
- [ ] `analyzeText(text, set)`: per-word results + summary (e.g. % decodable, out-of-set list)
- [ ] Morphology: handle prefixes/suffixes/inflections per the owner's rules
- [ ] Import format for the owner's existing curated concept groupings (seed data)
- [ ] Extensive unit tests, including owner-supplied example words and edge cases

## Phase 4: AI content generation

Branch: `feat/phase-4-ai-generation`

- [ ] Claude API client (server-side only; API key in env, never sent to the browser)
- [ ] Generate a passage from: interest/topic + `DecodableConceptsSet` + length
- [ ] **Generate → analyze → revise loop:** run output through the decoding engine and ask
      Claude to revise out-of-set words until the text fits (or flag the words that can't be fixed)
- [ ] Rewrite mode: turn supplied source text into decodable text
- [ ] Simple internal dev page to try it out
- [ ] Unit tests with a mocked Claude client; fixture-based tests of the revise loop

## Phase 5: Supabase foundation, auth & roles

Branch: `feat/phase-5-supabase-auth`

- [ ] Supabase CLI + local stack (Docker); migrations committed to the repo
- [ ] Generated TypeScript types from the database schema
- [ ] Auth: sign up / sign in / sign out with Next.js server-side sessions
- [ ] `profiles` table with role: `admin` | `teacher` | `student`
- [ ] Row-Level Security policies + integration tests proving each role's access
- [ ] CI runs integration tests against a local Supabase instance
- [ ] e2e: sign-up and sign-in flows

## Phase 6: Environments & deployment

Branch: `ci/phase-6-deployment`

Deploy early so every later phase ships to a real environment.

- [ ] Hosted Supabase project(s) (staging, then production)
- [ ] Vercel project: preview deploy per PR, production deploy from `main`
- [ ] Environment variables and secrets management (GitHub, Vercel, Supabase)
- [ ] Migrations applied automatically/safely on deploy
- [ ] Smoke e2e test against the preview deployment

## Phase 7: Decodable concepts sets

Branch: `feat/phase-7-concepts-sets`

- [ ] Database tables for concepts, sight words, morphemes and `DecodableConceptsSet`s
- [ ] Seed the owner's **curated sets** (admin-managed)
- [ ] Admin UI to create/edit curated sets
- [ ] Teacher picker: choose a curated grouping **or** pick individual concepts,
      sight words, prefixes etc.
- [ ] Teachers save **custom sets** to reuse
- [ ] Tests: RLS (teachers see their own custom sets plus curated ones), picker e2e

## Phase 8: Teacher authoring (hi + lo)

Branch: `feat/phase-8-teacher-authoring` (likely split into several PRs)

- [ ] "Hi" inputs: interest areas, curriculum requirements (free text), uploads
- [ ] Uploads: text, PDF, images → Supabase Storage → extract content
      (PDF text extraction; images via Claude vision)
- [ ] Generate a draft via Phase 4 using the chosen concepts set
- [ ] Editor with **live decodability highlighting** (out-of-set words marked)
- [ ] Site footer: "© <year> Elizabeth Holley"
- [ ] Save drafts; manage "my materials"
- [ ] Tests across the full flow, including e2e create-and-save

## Phase 9: Shared library & contributions

Branch: `feat/phase-9-library`

- [ ] Teachers submit materials to the shared library
- [ ] Admin review/approval queue
- [ ] Browse/search/filter by concepts set, interest area, length
- [ ] Track each teacher's contributions (feeds the contributor discount in Phase 12)

## Phase 10: Student reading experience

Branch: `feat/phase-10-student-reader` (likely split into several PRs)

- [ ] Classes/rosters; teachers create student accounts or class join codes
- [ ] Assign texts to students/classes
- [ ] **Warm-up:** practice the text's decodable concepts before reading
- [ ] **Reader:** the app reads aloud every out-of-set word (text-to-speech)
- [ ] **Help clicks:** student clicks any word to hear it; each click is logged
      (student, text, word, timestamp)
- [ ] Child-friendly, accessible UI (large type, simple navigation, keyboard support)
- [ ] Tests: help-click logging integration tests; e2e reading session

## Phase 11: Teacher insights

Branch: `feat/phase-11-teacher-insights`

- [ ] Per-student and per-class help-click views (which words, how often, over time)
- [ ] Group by decodable concept to show which concepts need re-teaching
- [ ] Export / print summary for lesson planning

## Phase 12: Subscriptions & billing

Branch: `feat/phase-12-billing`

- [ ] Stripe integration (Checkout + Customer Portal + webhooks)
- [ ] Tiers: teacher, student, and a **contributor discount** for library builders
- [ ] Feature gating by tier, enforced on the server
- [ ] Tests: webhook handling (integration), upgrade flow (e2e with Stripe test mode)

## Phase 13: Production hardening

Branch: `chore/phase-13-hardening`

- [ ] Error monitoring + logging
- [ ] Rate limiting on AI generation endpoints; cost tracking
- [ ] Privacy review for student data (see Open decisions)
- [ ] Accessibility audit; performance pass
- [ ] Backups and a restore check

---

## Future improvements

- **Read-aloud benchmarking:** the app listens to the student read aloud (speech
  recognition), compares against the text, and tracks progress over time.

## Open decisions

Only decisions that are still open are listed here. Once one is made, record it where it
applies (the phase checklist or `CLAUDE.md`) and remove its row.

| Decision                   | Needed by | Notes                                                                                                                |
| -------------------------- | --------- | -------------------------------------------------------------------------------------------------------------------- |
| Source of word respellings | Phase 3   | Owner-supplied word lists, conversion from an open pronunciation dictionary, AI-assisted with owner review, or a mix |
| Private data, public repo  | Phase 3   | Seed data, test words, prompts, reports vs. `CLAUDE.md` copyright rule. Proposed: fake fixtures, private real data   |
| Data access layer          | Phase 5   | Supabase JS client + generated types vs. an ORM like Drizzle                                                         |
| Dependabot security PRs    | Phase 6   | Alerts are on, security-update PRs are off. If turned on, `ignore` rules with `versions` apply to them too           |
| Text-to-speech provider    | Phase 10  | Browser Web Speech API (free, voices vary) vs. a cloud TTS (consistent, costs money)                                 |
| Student privacy compliance | Phase 10  | Children's data (e.g. COPPA, FERPA, state laws) affects how student accounts work. Get proper advice before launch   |
| Pricing per tier           | Phase 12  | Including the size of the contributor discount                                                                       |
