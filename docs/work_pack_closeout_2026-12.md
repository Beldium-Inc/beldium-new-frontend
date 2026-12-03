# Technology Work Pack: closeout, 3 December 2026

Source: `docs/work_pack_fixes_2026-11-24.md` (task cards OR-001 to OR-013). Status of B1, B6 and F1 to F6 was checked on 3 December against the merged pull requests. Everything else was worked on 3 December and is described below.

BE = `beldium-backend`, FE = this repo. Nothing was merged by this work, and no AWS, Vercel or other account action was taken.

## Headline

- Merged before today: 7 of the 13 development tasks (B1, B6, F1, F3, F4, F5, F6).
- **Open pull requests, waiting for review and merge:** B2, F7, B3. Merging all three makes 10 of 13.
- **Prepared, blocked on the owner:** B4 (needs O6), B5 (needs AWS access and a cost approval), F2 (needs Vercel access). Each has its change or guard ready and its steps written below.
- The 7 of 13 figure in the monthly report stays correct until those pull requests are merged.

## Development tasks

| # | Task | Card | Status | PR | What remains |
|---|---|---|---|---|---|
| B1 | Transaction evidence export | OR-008 | Done | BE [#47](https://github.com/Beldium-Inc/beldium-backend/pull/47) | None |
| B2 | Amounts due versus received | OR-009 | **PR open** | BE [#54](https://github.com/Beldium-Inc/beldium-backend/pull/54) | Review and merge. 939 tests pass |
| B3 | Pre-test security sweep | OR-006 | **PR open** | BE [#55](https://github.com/Beldium-Inc/beldium-backend/pull/55) | Review and merge (docs only). Follow-ups below |
| B4 | Two-step sign-in on | OR-005 | **Ready, blocked: O6** | BE [#56](https://github.com/Beldium-Inc/beldium-backend/pull/56) (draft, do not merge) | Owner steps below |
| B5 | Upload virus scanner running | OR-006 | **Prepared, blocked: O9 and cost approval** | BE [#57](https://github.com/Beldium-Inc/beldium-backend/pull/57) | Owner steps below |
| B6 | Fee fields (5% platform fee) | OR-008, OR-009 | Done | BE [#48](https://github.com/Beldium-Inc/beldium-backend/pull/48) | None |
| F1 | Miner portal slow-network test | OR-007 | Done | FE [#74](https://github.com/Beldium-Inc/beldium-new-frontend/pull/74) | None. Evidence is in `docs/evidence/OR-007` |
| F2 | Front end staging | OR-003, OR-012 | **Guard ready, blocked: Vercel access** | FE [#85](https://github.com/Beldium-Inc/beldium-new-frontend/pull/85) | Owner steps below |
| F3 | Enforce the security policy | OR-006 | Done | FE [#74](https://github.com/Beldium-Inc/beldium-new-frontend/pull/74) | None. See the note on F3 below |
| F4 | Release checklist | OR-012 | Done | FE [#74](https://github.com/Beldium-Inc/beldium-new-frontend/pull/74) | None. `docs/release_checklist.md` |
| F5 | "Get help" link in every portal | OR-013 | Done | FE [#74](https://github.com/Beldium-Inc/beldium-new-frontend/pull/74) | Set `VITE_SUPPORT_URL` once the support tool is chosen (D-07); it defaults to an email link |
| F6 | Export button on transaction screens | OR-008 | Done | FE [#83](https://github.com/Beldium-Inc/beldium-new-frontend/pull/83) | None |
| F7 | Show fees and balances | OR-009 | **PR open** | FE [#84](https://github.com/Beldium-Inc/beldium-new-frontend/pull/84) | Review and merge. The balance fields come from B2 (#54); the screens fall back safely if B2 is not deployed yet |

PR numbers for F1, F3, F4 and F5 are matched by card number and title (frontend #74, "Technology Work Pack frontend fixes (OR-003, OR-006, OR-007, OR-012, OR-013)"). Please confirm them against the status sheet.

### What each open pull request does

- **B2 (#54).** Invoice balance is the amount minus cleared payments. Status moves to part paid and paid on its own, and back if a payment is reversed. Overpayment, a payment in another currency, and a payment on a cancelled invoice are refused (400 from the API, and a validation error in the model so the admin site and scripts are covered). New `GET /api/v1/finance/invoices/outstanding/` lists invoices with a balance, oldest first, with balance, age and days overdue, and totals per currency. The B1 export now includes amount paid and balance. No database migration.
- **F7 (#84).** Balance due and the part paid or paid status on the main app's `/transactions` list and detail, and in the Miner Hub on the transactions list, transaction detail and finance page. A missing value shows as "-", never as 0, the same rule as the fee. Checked in the browser against a local backend running the B2 branch with the demo data (issued, part paid, paid, and no invoice all show correctly). Also fixed along the way: the Miner Hub finance totals added decimal strings as text; they now add numbers, per currency.
- **B3 (#55).** `docs/SECURITY_SWEEP_2026-12.md`. Findings: `check --deploy` clean, `pip-audit` clean for all 63 pinned packages, sign-in throttles in place and their 27 tests pass, no real secret in 230 commits. Also: `--with-decryption` added to the runbook SSM call (section 5), `QC_FAULT_PROBE_REPORT.md` committed (I read it first), and `*.sqlite3.backup` ignored.
- **B4 (#56).** One-line change in `deploy/ecs/config.json`, opened as a draft titled "DO NOT MERGE YET" with the checklist below.
- **B5 (#57).** A `check_scanner` command that proves the scanner works end to end, a task definition template, and the full steps. `CLAMAV_HOST` stays unset.
- **F2 (#85).** A build of the `staging` branch on Vercel now fails unless `VITE_API_URL` is set and is not the production API. Before, a forgotten variable would silently point staging at production data.

### Limits of what was checked

- The B3 `check --deploy` run used the production settings from the code with placeholder values. The real values are in SSM and were not read. To check them, run the command inside a running production task (the report says how).
- The docker entrypoint runs the same check with `--fail-level ERROR`, so a warning would not stop a container. Suggested follow-up for the backend owner: `WARNING`.
- The secret scan used patterns, not a dedicated scanner. Suggested follow-up: add gitleaks to CI.
- F3: the work pack asked for "a clean week on the live site" before enforcing the policy. The code comment records a local walk of every workspace on 25 November instead. If a week of live reports is still wanted, check the live consoles for "Refused to ..." messages.
- Pushes to the backend `main` deploy to production. Merge order suggestion: B3 (docs), B2, then F7. B4 only after O6.

## Owner steps for the blocked tasks

### B4: two-step sign-in on (owner: Emmanuel for O6, Gbemileke to merge)

1. Finish O6. Every Beldium staff member, laboratory user, inspector and sampler has the authenticator app set up (Security page). Suppliers, buyers and export agents are not asked.
2. Make sure at least two staff admins have saved their recovery codes, so a lost phone cannot lock everyone out.
3. Because `deploy/ecs/config.json` is shared, the change also affects staging. Merge it into the `staging` branch first, deploy, and sign in as one staff and one laboratory account.
4. In [BE #56](https://github.com/Beldium-Inc/beldium-backend/pull/56): tick the checklist, mark ready for review and merge to `main`.
5. Rollback: revert the commit and merge.

### B5: virus scanner (owner: whoever holds AWS access, see O9)

Full commands are in `docs/B5_CLAMAV_SETUP.md` in [BE #57](https://github.com/Beldium-Inc/beldium-backend/pull/57). Summary:

1. Get the Founder's approval for the running cost (one always-on task, 1 vCPU and 4 GB, roughly US$40 a month per environment at list prices; confirm on the AWS pricing page) and add it to the decision register. Decide O9.
2. Staging first. Create a security group that lets only the web tasks reach port 3310, a private DNS name (Cloud Map), and the ECS service from the task template.
3. Add `"CLAMAV_HOST": "clamav.beldium-staging.internal"` under `web` in `deploy/ecs/config.json`, merge to `staging`.
4. Run `python manage.py check_scanner` in a web task (expected: clean file clean, test virus caught). Upload one ordinary document and screenshot "Not scanned yet" becoming scanned. Save both for the OR-006 evidence.
5. Repeat with `ENV=production` before the change reaches `main`.

### F2: front end staging (owner: Vercel admin)

Steps are in the appendix of `docs/release_checklist.md`. Summary, once per Vercel project (main app, Miner Portal, Logistics portal):

1. Create a `staging` branch from `main` in this repo.
2. In the Vercel project, add the staging domain (for example `compliance.staging.beldium.com`) and set its Git branch to `staging`. Keep the `qualitycontrol.` and `warehouse.` prefixes in the main app.
3. Add `VITE_API_URL=https://api-staging.beldium.com` as a Preview variable limited to the `staging` branch. After [FE #85](https://github.com/Beldium-Inc/beldium-new-frontend/pull/85) merges, a staging build fails loudly without it. Main app also needs the `VITE_*_SITE_URL` links; logistics also needs `VITE_DATA_MODE=api`.
4. Backend owner: add the staging domains to `CORS_ALLOWED_ORIGINS`, `CSRF_TRUSTED_ORIGINS` and the matching portal origins on the staging API, or sign-in fails.
5. The staging API itself (`api-staging.beldium.com`) must exist. If it does not, that is a separate AWS task.

## CTO updated issue report (four issues)

| Issue | Status | PR | Owner action |
|---|---|---|---|
| 1. Persistent application recovery, all sectors | Audited. Already in place for the compliance portal: one application per organisation (database rule), delete refused through the API, answers saved to the server, sign in resumes an unfinished application or shows its status. No code change. Not audited: the Miner Hub and haulage company portals, which have their own flows. | none | Decide whether audited admin removal of an application is wanted; today nobody can remove one. Check Miner Hub and haulage resume separately. |
| 2. Document upload failure on Q&C step 9 | Already fixed by QC-02 direct-to-S3 uploads (merged 3 Dec): separate messages for session ended, refused file, connection lost and server fault; finishing an upload is safe to repeat; a retry replaces the document, no duplicates. Tests in `compliance/test_direct_uploads.py`. | merged earlier | Confirm on production after the next deploy that the S3 bucket CORS allows the portal origins. |
| 3. Organisation Profile missing from the Q&C sidebar | Built: sidebar entry, verified record next to declared application, documents, Resume or View Application, change requests reviewed by Beldium. Checked in the browser against a local backend. | backend [#59](https://github.com/Beldium-Inc/beldium-backend/pull/59), frontend [#87](https://github.com/Beldium-Inc/beldium-new-frontend/pull/87) | Merge backend first, then frontend. A migration (organisations 0007) runs on deploy. |
| 4. Q&C invitation email headed "Beldium Mining Compliance" | Fixed: email headings, subject, sender and accept link now follow the organisation's sector. Server checks (expiry, revoked, used, wrong recipient, wrong sector) pinned by tests. | backend [#58](https://github.com/Beldium-Inc/beldium-backend/pull/58) | Merge. Set `QUALITY_PORTAL_URL` on production if it differs from the default. |

## Operations tasks (O1 to O9)

These are done in AWS, Vercel and Truehost consoles, so I cannot see their outcome from the code or the pull requests. Only O1 has a recorded status in the work pack. Statuses below are what the documents say; the owner must confirm the rest before the closeout is signed.

| # | Task | Card | Status | Evidence or link | Remaining owner action |
|---|---|---|---|---|---|
| O1 | Restore test, retention, versioning | OR-004 | Done 24 Nov (work pack) | Screenshots still owed for the evidence folder | Add the screenshots |
| O2 | AWS monthly budget and November anomaly | OR-003 | Not confirmed | None found | Owner to confirm or complete |
| O3 | Uptime checks and alerts | OR-010 | Not confirmed | None found | Owner to confirm or complete |
| O4 | Truehost renewal screenshot and DNS export | OR-002 | Not confirmed | None found | Owner to confirm or complete |
| O5 | Vercel free plan commercial use check | OR-003 | Not confirmed | None found | Owner to confirm; if not allowed, add the paid plan to the decision register |
| O6 | Admin access list and authenticator set-up | OR-001, OR-005 | Not confirmed | None found | Owner to confirm. **Gates B4** |
| O7 | Rename AWS account to "Beldium Inc" | OR-001 | Not confirmed | None found | Owner to confirm (any time) |
| O8 | Pen test quotes, fee-model message, support tool comparison | OR-006, OR-009, OR-013 | Not confirmed | None found | Owner to confirm. The fee model is decided (5% of contract value, seller pays, fixed at settlement) and now shown in the app; the support tool choice (D-07) decides `VITE_SUPPORT_URL` |
| O9 | Who runs B5 (AWS access) | OR-006 | Open decision | None | Decide. **Gates B5** |

## What the owner needs to decide this week

1. Review and merge BE #55, BE #54 and FE #84 (in that order).
2. O6 status, so B4 can go.
3. O9 and the scanner running cost, so B5 can go.
4. Vercel access for F2.
