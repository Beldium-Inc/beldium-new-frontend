# Backend changes for separate sessions

For: Leke
Prepared: 29 December 2026
Backend version read: `origin/main` at `3edc190`. Nothing in the backend repository was changed.

## 1. What we need and why

The frontend is being split into three deployments: hubs, compliance and money. Splitting the pages does not help if one sign in works everywhere, and today it does. We need the backend to know which site a session belongs to, and to refuse it anywhere else.

The rule we want:

| Session | Works on | Does not work on |
|---|---|---|
| Hub | the hub sites | compliance, finance, insurance |
| Compliance | compliance.beldium.com | finance, insurance, hubs |
| Finance | finance.beldium.com | insurance, compliance, hubs |
| Insurance | insurance.beldium.com | finance, compliance, hubs |
| Mining and logistics | as today | nothing changes for them |

### What was tested

These were run as temporary tests on a separate copy of `3edc190` with an in-memory database. The version running live was not tested.

| Test | Result today | Result we want |
|---|---|---|
| Sign in on export, then refresh with the compliance address as Origin | 200, new token | 401 |
| Same, with the finance address as Origin | 200, new token | 401 |
| Call `/auth/me/` from the compliance address with the export access token | 200 | 401 |
| A compliance account signs in on finance | 200 | Decision needed, see section 9 |
| Sign in from insurance, manufacturing or marketplace, default settings | 403 `portal_undetermined` | 200 |
| A staff account with no authenticator app signs in on compliance | 200, full token | Sign in works, decisions are refused |
| An exporter's own owner clears their own shipment | 200, shipment is cleared | 403 |

### Fix this one first

**`POST /api/v1/export/shipments/{id}/decide/` lets an exporter clear their own shipment.** In `export/views.py`, `decide` calls `editable_exporter`, which checks that the person can edit the exporter's record. It should check that the person can review it. The same check is used by `close_non_conformity`, so an exporter can also close a finding raised against them. This does not depend on anything else here and can go out on its own.

Expected: only a reviewer for that exporter, or Beldium staff, may do either. Nobody may do it for an organisation they belong to.

## 2. What the backend already has

Please build on these rather than replacing them.

- The refresh token is already in an httpOnly, Secure, SameSite=Lax cookie with no Domain (`accounts/refresh_cookie.py`).
- Authenticator app codes, backup codes and a lockout after five wrong codes (`accounts/mfa.py`).
- `SECOND_FACTOR_ENFORCED`, off by default. It only covers Quality and Control and the vault, and only checks that the app has been set up. It does not ask for a code before a decision.
- Role and ownership checks on most decision endpoints. Section 6 lists where they fall short.

## 3. How requests will arrive

When the switch is on, the browser on compliance, finance and insurance no longer calls `api.beldium.com`. It calls its own address, for example `https://finance.beldium.com/api/v1/auth/me/`, and our server forwards the call to the API. We call this the forwarder. Hubs, mining and logistics keep calling the API directly.

Every forwarded request carries:

| Header | Value |
|---|---|
| `Origin` | The site's own address, set by our server and not copied from the browser |
| `X-Beldium-Forwarder-Key` | A secret shared by our server and the API. It never reaches the browser |
| `X-Beldium-Client-IP` | The visitor's address |
| `Authorization` | The access token, as today |
| `Cookie` | Only on `/auth/` calls, and only `beldium_refresh` |

**You do not need to rename your cookie.** The forwarder takes `beldium_refresh` from your answer and gives the browser a cookie named `__Host-beldium_session` instead. That cookie is httpOnly, Secure, SameSite=Strict and has no Domain, so the browser will only ever send it to that exact hostname. The forwarder also removes `refresh` from the answer body, so page scripts never see it.

## 4. New settings

| Setting | Purpose | Start value |
|---|---|---|
| `FORWARDER_KEY_COMPLIANCE` | Secret for the compliance deployment | A long random value |
| `FORWARDER_KEY_MONEY` | Secret for the finance and insurance deployment | A different long random value |
| `FORWARDER_KEY_COMPLIANCE_PREVIOUS`, `FORWARDER_KEY_MONEY_PREVIOUS` | Accept the old key while it is being changed | Empty |
| `SESSION_SITE_ENFORCEMENT` | `off`, `report` or `on` | `off` |
| `STEP_UP_ENFORCEMENT` | `off`, `report` or `on` | `off` |

`report` means: allow the request, but record that it would have been refused. Record the endpoint, the session's site and the user id. Never record a token, cookie, code or key.

Existing settings to extend:

| Setting | Change |
|---|---|
| `COMPLIANCE_PORTAL_ORIGINS` | Add `https://insurance.beldium.com`, `https://manufacturing.beldium.com`, `https://marketplace.beldium.com` |
| `CORS_ALLOWED_ORIGINS` | Add `https://manufacturing.beldium.com`, `https://marketplace.beldium.com`, `https://insurance.beldium.com`. Remove compliance, finance and insurance only in the last step of section 8 |
| `CSRF_TRUSTED_ORIGINS` | The same additions |
| `WAREHOUSING_PORTAL_URL` | `https://warehousing.beldium.com`, which is the default. Check that the live value is not `warehouse.beldium.com`, which does not work |

The defaults above were read from `core/settings.py`. The live values are UNVERIFIED. When checked in December, the live API refused browser calls from finance, insurance, manufacturing and marketplace.

## 5. Sessions

### 5.1 Decide which site a request is from

Add one function, for example `session_site_for_request(request)`, next to `accounts/portal.py`.

| Request | Site |
|---|---|
| Valid compliance key and compliance Origin | `compliance` |
| Valid money key and finance Origin | `finance` |
| Valid money key and insurance Origin | `insurance` |
| No key, hub Origin | `hubs` |
| No key, mining Origin | `mining` |
| No key, logistics Origin | `logistics` |
| No key, compliance, finance or insurance Origin | `direct`. Allowed until section 8 step 7, then refused |
| Wrong key, or a key with an Origin it does not cover | Refuse with 403 `forwarder_refused` |

Compare keys with `hmac.compare_digest`. Origin alone is not proof, because a program outside a browser can send any Origin it likes. The key is the proof.

Leave `User.portal` alone. It locks an account to one value, and existing finance accounts are stored as `compliance`, so changing it would lock people out.

### 5.2 Put the site in the token

Add two claims to both the refresh and the access token:

- `site`: the value from 5.1
- `sid`: a random id for this sign in. It stays the same when the token is refreshed

Every place that issues a token must set them. These are the ones found:

| Endpoint | Where |
|---|---|
| `POST /auth/token/` | `VerifiedTokenObtainPairSerializer` |
| `POST /auth/token/refresh/` | `ThrottledTokenRefreshView`, which calls `RefreshToken.for_user` and would lose the claims unless they are copied |
| `POST /auth/mfa/verify/` | `MfaVerifyView` |
| `POST /auth/verify-email/` | `VerifyEmailView` |
| `POST /auth/change-email/confirm/` | `ChangeEmailConfirmView` |

One shared function that issues tokens for all five would be safest. The two step challenge should also carry `site`, because it only carries the portal today and finance and compliance share one.

### 5.3 Check it on every request

Replace the default authentication class with one that extends `JWTAuthentication`. After the token is checked:

1. Work out the site of the request.
2. If the token has a `site` and it differs from the request's site, refuse with 401 `session_wrong_site`.
3. If the token has no `site`, it was issued before this change. Allow it until section 8 step 7.

Point 2 means a compliance, finance or insurance token is useless without the forwarder key, even if it is stolen.

The refresh endpoint needs the same check on the refresh token itself, because it does not require an access token. A refused refresh must not cancel the token, or a stray call from one site would sign the person out of another.

Mining and logistics tokens get `site` values that match their own requests, so nothing changes for those projects.

### 5.4 Sign out

`POST /auth/logout/` should end only this session. A person signed in to finance and compliance has two sessions. Password change and password reset should still end all of them.

### 5.5 Visitor address and rate limits

This must be ready before the forwarder is switched on. Several limits count by address: registration (10 an hour), refresh (120 an hour) and code checks at sign in (20 in 10 minutes). Behind the forwarder every visitor would appear to come from our server, so a few busy users would lock out everyone else.

In `common/ip.py`, and wherever a rate limit reads the address:

- If the forwarder key is valid, use `X-Beldium-Client-IP`, after checking that it is a real IP address.
- Otherwise ignore that header completely and keep today's `NUM_PROXIES` rule.

Rate limits use `get_ident` from the framework rather than `common/ip.py`, so both need the change.

### 5.6 Caching

Send `Cache-Control: private, no-store` on every `/api/v1/` answer. Only a few views set it today. The forwarder already adds it, but hubs, mining and logistics call the API directly.

### 5.7 Logging

Check that access logs, error reports and debug logs do not record `Authorization`, `Cookie`, `Set-Cookie`, `X-Beldium-Forwarder-Key`, passwords or codes. What the live logging records is UNVERIFIED.

## 6. Checks on each sensitive endpoint

Each endpoint below needs four checks, all in the backend:

1. The session's site is allowed.
2. The person's role allows the action.
3. The record belongs to an organisation they may act for, and is not their own organisation when they are reviewing.
4. A recent second step, if the last column says yes. See section 7.

"Role and record checks today" comes from reading the code. All paths start with `/api/v1`.

### 6.1 Compliance decisions

Allowed session: `compliance` only.

| Endpoint | Role and record checks today | Change | Second step |
|---|---|---|---|
| `POST /compliance-applications/{id}/decide/` | Staff only | Add session check | Yes |
| `POST /compliance-applications/{id}/documents/{id}/review/`, `.../evidence/{id}/review/`, `.../request-document/` | Staff only | Add session check | No |
| `POST /compliance-applications/{id}/conditions/` | Member, then a review check | Add session check | No |
| `POST /organisations/{id}/decide/` | Staff only | Add session check. The mining and logistics code also contains this call. It can only succeed for staff, so confirm no one decides organisations from there first | Yes |
| `POST /onboarding/regulator-requests/{id}/approve/` and `/reject/` | Staff only | Add session check | Yes |
| `POST /mining/applications/{id}/approve/`, `/reject/`, `/verify-organisation/`, `/reject-organisation/` | Desk role, and must have claimed it | Add session check. Refuse the reviewer's own organisation | Yes |
| `POST /mining/organisation-verification/{id}/{decision}/` | Desk role | Same | Yes |
| `POST /mining/applications/{id}/claim/`, `/release/` | Desk role or claimant | Add session check. Here release means giving back a claim, not releasing money | No |
| `POST /processing/applications/{id}/decide/` | Reviewer check | Add session check. Refuse own organisation | Yes |
| `POST /logistics/applications/{id}/decide/` | Assigned reviewer. Already refuses own organisation for everyone except staff | Add session check | Yes |
| `POST /export/applications/{id}/decide/` | Assigned reviewer | Add session check. Refuse own organisation | Yes |
| `POST /export/shipments/{id}/decide/`, `.../non-conformities/{id}/close/` | **Wrong check. See section 1** | Require a reviewer. Add session check | Yes |
| `POST /warehousing/applications/{id}/decide/` | Assigned reviewer | Add session check. Refuse own organisation | Yes |
| `POST /governance/members/{id}/decide/` | Super administrator, and not their own access | Add session check | Yes |
| `POST /governance/policies/{id}/transition/`, `/governance/findings/{id}/verify/`, `/close/` | Governance role | Add session check | Yes for approve and verify |
| `POST /marketplace/sellers/{id}/decide/`, `/products/{id}/review/`, `/disputes/{id}/resolve/` | Reviewer for that seller | Add session check. Refuse own organisation | Yes |

### 6.2 Quality and Control, and the vault

Quality and Control staff work on `qualitycontrol.beldium.com`, which is a hub. Allowed sessions: `hubs` and `compliance`.

| Endpoint | Change | Second step |
|---|---|---|
| `POST /quality/applications/{id}/decide/`, `/professional-applications/{id}/decide/` | Add session check | Yes |
| `POST /quality/samples/{id}/certificate/`, `/batches/{id}/certificate/`, `/certificates/{id}/revoke/` | Add session check | Yes |
| `POST /quality/batches/{id}/decision/`, `/batches/{id}/holds/{id}/release/`, `/second-approvals/{id}/decide/` | Add session check | Yes |
| `POST /quality/role-assignments/{id}/approve/` | Add session check | Yes |
| `POST /vault/documents/{id}/approve/` | Add session check. Already needs a second person | Yes |

Because these are done on a hub, the second step matters most here.

### 6.3 Money

| Endpoint | Role and record checks today | Allowed session | Second step |
|---|---|---|---|
| `POST`, `PUT`, `PATCH`, `DELETE /finance/invoices/` | Seller's owner, admin or compliance manager, or staff | `compliance`, `finance`, `mining` | Yes for staff |
| `POST`, `PUT`, `PATCH`, `DELETE /finance/payments/` | Same | `compliance`, `finance`, `mining` | Yes for staff |
| `POST /ecosystem/transactions/{id}/advance-stage/` | **No role check.** Anyone who can see the transaction, including a regulator, can move it to any later stage | `compliance`, `mining`, `hubs`. Also decide which party may set each stage, and refuse regulators | Yes for staff |
| `POST /marketplace/payments/receive/` | Signed message from the payment provider | No session. Must never accept one | No |

**Do not limit the finance endpoints to finance sessions.** The Miner Hub calls `/finance/invoices/` and `/finance/payments/`, and would stop working.

Two more points on payments:

- A new payment is saved as `cleared` straight away, and its status can be edited later by the seller. Consider allowing only staff to set or change `status`.
- Payments and invoices can be deleted. For money records, cancelling with a reason is safer than deleting.

`POST /warehousing/release-requests/{id}/decide/` is a warehouse releasing goods to a customer. It is done by the warehouse's own administrators on the warehouse site, so it should stay available to `hubs`. Whether it needs a second step is question 3 in section 9.

### 6.4 Finance, insurance, manufacturing and marketplace hub decisions

There are no API endpoints for these yet. The screens use practice data held in the browser. When you build them, please include all four checks from the start.

### 6.5 Endpoints that need no session check

Customer actions such as registering, joining an organisation, inviting members, uploading documents and submitting applications stay open to any signed in session. Their role and record checks stay as they are.

## 7. Second step before a decision

Signing in with a code is not enough, because a session stays open for hours. Staff and reviewers must enter a fresh code shortly before they approve, reject or release money.

### 7.1 New endpoint

`POST /api/v1/auth/step-up/`, signed in, body `{"code": "123456"}`.

| Case | Answer |
|---|---|
| Correct authenticator code | 200 `{"valid_until": "2026-12-29T10:05:00Z"}` |
| Wrong code | 400 `mfa_code_invalid`, counted towards the existing lockout |
| Locked | 429 `mfa_locked` |
| No authenticator app set up | 403 `second_factor_setup_required` |

- Store the time against the `sid` of the session, on the server. A step up on one site must not count on another.
- It lasts five minutes.
- Use `mfa.verify`, but do not accept backup codes here.
- Record success and failure in the account audit, without the code.

### 7.2 Check on the decision endpoints

If the endpoint says yes, the person is staff or acting as a reviewer, and there is no step up in the last five minutes, refuse with:

- status 403
- code `step_up_required`
- message "Enter a code from your authenticator app to continue."

Check this **before** changing anything. The frontend sends the same request again after the code is accepted, so nothing may have been saved the first time.

The frontend part is built and switched off. When it sees `step_up_required` it asks for the code, calls the new endpoint and repeats the request once.

## 8. Release order

Each step is safe to leave in place while waiting for the next one. Mining and logistics are not changed at any step.

| Step | Who | What | Undo |
|---|---|---|---|
| 1 | Leke | Fix the export shipment check | Redeploy the previous version |
| 2 | Leke | Release sections 5.1 to 5.7 and 7 with both settings `off`. New tokens carry `site` and `sid`, and nothing is refused | Redeploy the previous version |
| 3 | Leke | Add the new origins from section 4. Test sign in on every site, including mining and logistics | Restore the old values |
| 4 | Leke and Emmanuel | Create the two keys and put them in the API and the frontend servers. Set `SESSION_SITE_ENFORCEMENT=report` | Set it to `off` |
| 5 | Emmanuel | Switch the forwarder on for insurance and finance, then compliance. People on those sites sign in once more | Switch it off and redeploy. People sign in once more |
| 6 | Leke | Wait at least eight days, so tokens from before step 2 have run out. Read the report. It should show nothing from real use | Nothing to undo |
| 7 | Leke | Set `SESSION_SITE_ENFORCEMENT=on`. Refuse `direct` sessions and tokens with no `site` | Set it to `report` |
| 8 | Both | Tell staff to set up the authenticator app. Set `STEP_UP_ENFORCEMENT=report`, switch on the frontend part, then set it to `on` | Set it to `off` |
| 9 | Leke | Remove compliance, finance and insurance from `CORS_ALLOWED_ORIGINS` | Add them back |

Points to watch:

- Do not do step 5 before steps 2 and 4. Without 5.5, all visitors share one rate limit.
- Finance and insurance are one deployment, so they share one key and one switch.
- After step 7, the forwarder cannot simply be switched off. Set enforcement back to `report` first.
- To change a key, put the old one in the matching `_PREVIOUS` setting, add the new one, update the frontend, then clear the old one.

## 9. Decisions needed

1. **Who may sign in on finance and insurance?** Today any account in the compliance group can. Suggested: members of a financing institution on finance, and staff on compliance only. There is no organisation type for insurers or manufacturers yet, so one is needed.
2. **Is five minutes right for the second step?** Suggested: yes.
3. **Should a warehouse administrator enter a code before releasing goods?** Suggested: not in this release.
4. **Should a reviewer who is not Beldium staff, such as a compliance partner, also need the second step?** Suggested: yes, because they make the same decisions.

## 10. How to test it

Automated tests to add in the backend:

1. A token from each site is accepted on its own site and refused with `session_wrong_site` on every other.
2. The same for the refresh cookie. The refused refresh does not cancel the original session.
3. A compliance token sent without the key is refused.
4. A wrong key, or the money key with the compliance Origin, is refused.
5. `X-Beldium-Client-IP` is ignored without a valid key.
6. Two visitors behind the forwarder have separate rate limits.
7. `site` and `sid` survive a refresh, for all five endpoints in 5.2.
8. For every endpoint in section 6: wrong site, wrong role, another organisation's record and own organisation are each refused.
9. For every endpoint marked yes: refused without a step up and nothing saved, accepted with one, refused again after five minutes, and refused with a step up from another site.
10. Mining and logistics: sign in, refresh, sign out, and the Miner Hub invoice and payment calls all still work with both settings `on`.

By hand on staging, after step 5:

1. Sign in on export. Open compliance in the same browser. You must be asked to sign in.
2. Sign in on finance. Open insurance. You must be asked to sign in.
3. In the browser's developer tools on finance, check that the only session cookie is `__Host-beldium_session`, with HttpOnly and Secure ticked and no Domain.
4. Sign out on finance. Compliance must stay signed in.
5. Open the Miner Hub and the Logistics Hub. Sign in, reload the page, and sign out.

## 11. What is waiting on this

| Frontend part | State | Needs from the backend |
|---|---|---|
| Forwarder | Built, off by default | Sections 4, 5.1, 5.2, 5.3 and 5.5 |
| Separate sign in for finance and insurance | Comes with the forwarder | Same, plus the origins in section 4 |
| Code before a decision | Built, off by default | Section 7 |
| Test that a hub session is refused on compliance and money | Marked pending in `tests/unit/api-forwarder.test.ts` | Section 5.3 with enforcement `on` |

One limit to know about: files sent through the forwarder are subject to the hosting provider's size limit. Vercel documents a limit of 4.5 MB for a request. A 20 MiB limit is in public beta and has to be switched on for the project. Compliance application documents already go straight to storage, but other uploads, such as vault, mining and governance files, go through the API. Before step 5 for compliance, please offer the direct upload used by `compliance/direct_uploads.py` for those too, or we move compliance to AWS first.
