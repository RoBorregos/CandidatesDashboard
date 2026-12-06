# Changelog

## [Unreleased]

### Security
- Upgraded Next.js 14.2 → 15.5.29 and React 18 → 19 (RCE/SSRF/DoS advisories, issue 002).
- Bumped next-auth to 4.24.15 and forced `@auth/core` ≥ 0.41.3 (issue 003).
- Removed unused `swiper`, `@nextui-org/react` and `formik` (issue 004).
- Forced patched `effect` / `@effect/platform` under uploadthing (issue 005).
- Bumped sharp to 0.35.6, csv-parse to 7, zod to 4, `@t3-oss/env-nextjs` to 0.13 (issues 006, 007, 010).
- Upgraded ESLint to 9 and refreshed transitive deps; `npm audit` now reports 0 vulnerabilities (issues 008, 009).
- Deleted `team.saveDriveLink` / `team.saveGithubLink`, which let any user edit any team's links (issue 011).
- Deleted the self-service `team.createTeam`; teams are created by admins only (issue 012).
- Admin/Judge roles are re-checked against the `Admin`/`Judge` tables on every request; removed staff are demoted and their sessions revoked (issue 014).
- Removed the admin "Run Test Case" mutation that wiped every round in production, and the unused `uploadTeamData` that read a PII CSV (issue 015).
- Judge → score foreign keys are now `ON DELETE RESTRICT`, so deleting a judge can't erase scores (issue 016).
- CI no longer exports every secret; actions pinned by SHA, least-privilege token, install with `--ignore-scripts` (issue 017).
- Added `X-Frame-Options`, `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`; disabled `X-Powered-By` (issue 018).
- Removed candidate CSV/XLSX files from the repo and `public/`; data files are now git-ignored (issue 019).
- Removed `console.log` calls that wrote sessions and team PII to server logs (issue 020).

### Added
- CI runs `npm audit --omit=dev --audit-level=high` and `next build` (which type-checks and lints); Dependabot config (issue 030).

### Changed
- Dynamic route `params` and `headers()` are awaited (Next 15 API).
- Coerced number fields in judge form schemas use `z.coerce.number<number>()` (zod 4 typing).
