# Hi-Lo Reading

A SaaS app for creating **true hi-lo reading materials**: high-interest texts that students
can actually decode, built from the phonics concepts they've learned.

- **Teachers** create texts from interest areas, curriculum requirements or uploaded material,
  limited to a chosen set of decodable concepts (phonics patterns, sight words, morphemes).
- **The library** grows as teachers contribute their materials.
- **Students** warm up on a text's decodable concepts, then read it with support. The app reads
  unfamiliar words aloud and logs help requests for the teacher.

## Status

Early development. The app scaffold, CI and test harness are done; the decoding engine is next.
See [`build_plan.md`](build_plan.md) for the roadmap and current status.

## Tech stack

- **In use:** TypeScript · Next.js · Tailwind CSS · Vitest · Playwright · GitHub Actions
- **Planned:** Supabase (PostgreSQL) · Claude API

## Getting started

Prerequisites: [nvm](https://github.com/nvm-sh/nvm) (or another Node version manager),
and pnpm.

```sh
git clone https://github.com/Biz-codes/hi-lo-reading.git
cd hi-lo-reading
nvm install          # installs the Node version in .nvmrc
pnpm install         # installs dependencies and git hooks
pnpm dev             # http://localhost:3000
```

Useful scripts: `pnpm lint`, `pnpm format`, `pnpm typecheck`, `pnpm build`,
`pnpm test`, `pnpm test:e2e`.

## Contributing

- Branch per change; PRs into `main` (protected).
- [Conventional Commits](https://www.conventionalcommits.org/) for commit messages and PR titles.
- All tests must pass in CI before merging.

## License

Copyright © 2026 Elizabeth Holley. All rights reserved.
This code is publicly visible for viewing only. See [`LICENSE`](LICENSE).
