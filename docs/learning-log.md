# Learning Log

Per-topic ratings given after each code walkthrough (see "Learning mode" in `CLAUDE.md`).
Claude reads this at the start of each session and checks a topic's history before explaining it.

- **SCHEMA:** 1 = already knew it … 5 = brand new. 5–3 keep full detail (3 = review the
  basics of a familiar tool); 2 = briefer; 1 = skip.
- **QUALITY:** 1 = unclear or wrong … 5 = perfectly clear and trustworthy. Below 5 → check
  chat feedback for the cause, and fact-check that topic more next time.

| Date       | Phase / step                     | Topic                                                                        | SCHEMA | QUALITY | Notes                                                                                                    |
| ---------- | -------------------------------- | ---------------------------------------------------------------------------- | ------ | ------- | -------------------------------------------------------------------------------------------------------- |
| 2026-12-16 | Phase 1 / step 1: scaffold       | Next.js App Router file conventions                                          | 4      | 4       | Unclear: "plain React" used without definition; owner asked. Define framework vs. library terms up front |
| 2026-12-16 | Phase 1 / step 1: scaffold       | Next.js server vs. client components                                         | 4      | 5       |                                                                                                          |
| 2026-12-16 | Phase 1 / step 1: scaffold       | Next.js generated route types                                                | 4      | 5       | `LayoutProps`, `next typegen`                                                                            |
| 2026-12-16 | Phase 1 / step 1: scaffold       | Next.js config: Cache Components & Partial Prefetching                       | 3      | 5       |                                                                                                          |
| 2026-12-16 | Phase 1 / step 1: scaffold       | Version pinning (.nvmrc, engines, packageManager, lockfile)                  | 3      | 5       |                                                                                                          |
| 2026-12-16 | Phase 1 / step 1: scaffold       | pnpm specifics (peer deps, allowBuilds)                                      | 2      | 5       |                                                                                                          |
| 2026-12-16 | Phase 1 / step 2: code quality   | Prettier vs. ESLint roles                                                    | 4      | 5       |                                                                                                          |
| 2026-12-16 | Phase 1 / step 2: code quality   | ESLint flat config                                                           | 4      | 5       |                                                                                                          |
| 2026-12-16 | Phase 1 / step 2: code quality   | Prettier config & plugins                                                    | 4      | 5       | Tailwind class sorting, .prettierignore                                                                  |
| 2026-12-16 | Phase 1 / step 2: code quality   | EditorConfig                                                                 | 3      | 5       |                                                                                                          |
| 2026-12-16 | Phase 1 / step 2: code quality   | npm scripts (write vs. check modes, `&&` chaining)                           | 3      | 5       |                                                                                                          |
| 2026-12-16 | Phase 1 / step 3: git hooks      | Git hooks (pre-commit, commit-msg, exit codes, core.hooksPath)               | 3      | 5       |                                                                                                          |
| 2026-12-16 | Phase 1 / step 3: git hooks      | husky (shareable hooks, `prepare` script)                                    | 3      | 5       |                                                                                                          |
| 2026-12-16 | Phase 1 / step 3: git hooks      | lint-staged (staged-only, auto-fix + restage, `--max-warnings=0`)            | 3      | 5       |                                                                                                          |
| 2026-12-16 | Phase 1 / step 3: git hooks      | commitlint & Conventional Commits rules                                      | 2      | 5       |                                                                                                          |
| 2026-12-16 | Phase 1 / step 4: GitHub Actions | GHA workflow structure (events, jobs, steps, runners)                        | 4      | 5       |                                                                                                          |
| 2026-12-16 | Phase 1 / step 4: GitHub Actions | GHA CI setup steps (checkout, pnpm/Node setup, caching, `--frozen-lockfile`) | 4      | 5       |                                                                                                          |
| 2026-12-16 | Phase 1 / step 4: GitHub Actions | GHA permissions & concurrency                                                | 4      | 5       |                                                                                                          |
| 2026-12-16 | Phase 1 / step 4: GitHub Actions | Script injection in GHA (expressions vs. env vars)                           | 4      | 5       |                                                                                                          |
| 2026-12-16 | Phase 1 / step 5: repo hygiene   | GitHub PR templates (squash-merge uses PR body)                              | 2      | 5       |                                                                                                          |
| 2026-12-16 | Phase 1 / step 5: repo hygiene   | GitHub issue forms (YAML forms vs. Markdown templates)                       | 4      | 5       |                                                                                                          |
| 2026-12-16 | Phase 1 / step 5: repo hygiene   | Dependabot configuration (ecosystems, grouping, commit prefixes)             | 3      | 5       |                                                                                                          |
| 2026-12-16 | Phase 1 / step 5: repo hygiene   | Semantic versioning (major / minor / patch)                                  | 3      | 5       |                                                                                                          |
