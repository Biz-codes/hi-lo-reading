# Build Plan

Each phase is **one branch → one PR → merged to `main` with green CI**.
Large phases may be split into several PRs; note that in the phase when it happens.
Check boxes off as work merges.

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

- [ ] `create-next-app`: TypeScript (strict), App Router, ESLint, `src/` dir
- [ ] Prettier + ESLint config; `.editorconfig`; `.nvmrc` / `engines` pinned
- [ ] Husky + lint-staged (format/lint staged files on commit)
- [ ] commitlint (Conventional Commits enforced on every local commit)
- [ ] GitHub Actions `ci.yml`: install → lint → type check → build, on every PR
- [ ] GitHub Actions PR-title check (Conventional Commit format)
- [ ] PR template + issue templates; Dependabot for npm + GitHub Actions
- [ ] Add CI jobs as **required status checks** in branch protection
- [ ] `package.json`: `"author": "Elizabeth Holley"`, `"license": "UNLICENSED"`
- [ ] Fill in `CLAUDE.md` → Commands and Project structure

## Phase 2: Test harness

Branch: `test/phase-2-test-harness`

- [ ] Vitest + React Testing Library for unit/component tests
- [ ] Vitest integration-test project (separate config/folder; will run against local Supabase)
- [ ] Playwright for e2e (runs against a production build in CI)
- [ ] One example test of each kind, so the pattern is clear
- [ ] Coverage reporting with a minimum threshold enforced in CI
- [ ] CI: separate `unit`, `integration`, `e2e` jobs, all required checks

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
| Data access layer          | Phase 5   | Supabase JS client + generated types vs. an ORM like Drizzle                                                         |
| Text-to-speech provider    | Phase 10  | Browser Web Speech API (free, voices vary) vs. a cloud TTS (consistent, costs money)                                 |
| Student privacy compliance | Phase 10  | Children's data (e.g. COPPA, FERPA, state laws) affects how student accounts work. Get proper advice before launch   |
| Pricing per tier           | Phase 12  | Including the size of the contributor discount                                                                       |
