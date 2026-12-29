# Splitting the frontend into three deployments

Written 29 December 2026 for Emmanuel. The backend side is in `docs/backend-changes-for-leke.md`.

One repository is deployed three times. Each deployment has its own `DEPLOY_TARGET` and serves only its own addresses. Everything else is refused.

| Target | Addresses | Release |
|---|---|---|
| `hubs` | manufacturing, processing, export, warehouse, qualitycontrol and marketplace, all `.beldium.com`. Also the older `warehousing` and `qac` | Automatic, from `main` |
| `compliance` | `compliance.beldium.com` | By hand |
| `money` | `finance.beldium.com`, `insurance.beldium.com` | By hand |

A fourth value, `all`, serves everything. The original project uses it while its domains are moved out one at a time.

The list of addresses lives in `src/lib/deployment/map.ts`. Change it there and nowhere else.

The mining and logistics projects are separate. Nothing in this guide changes them.

## Before you merge

Do these in order. The first one matters most.

1. **In the existing Vercel project that serves `compliance.beldium.com`, add these variables, then merge.** Without `DEPLOY_TARGET` the first build after the merge stops with an error. The live site stays up on the old version, but no update gets out.

   | Variable | Vercel environment | Value |
   |---|---|---|
   | `DEPLOY_TARGET` | Production and Preview | `all` |
   | `DEPLOY_ENV` | Production | `production` |
   | `DEPLOY_ENV` | Preview | `preview` |

2. **Check which project that is.** This repository feeds three Vercel projects: `beldium-new-frontend`, `beldium-new-frontend-clys` and `miners-portal`. I could not see their settings. Open each one, then Settings, Domains, and note which has `compliance.beldium.com`. If a second project also builds from the root folder of this repository, it needs `DEPLOY_TARGET=all` too. Projects whose root folder is `Beldium-Miner-Hub` or `llogisticsportal` do not read this variable and need nothing.
3. **Fix `warehouse.beldium.com`.** On 29 December it answered "The deployment could not be found on Vercel", which means no project has that domain. `warehousing.beldium.com` works. The app treats `warehouse.beldium.com` as the main address and links to it, so add it to the project that has `warehousing.beldium.com`.
4. **Look for addresses that are not in the table at the top.** While you are in that project's domain list, check every production domain. After the merge, any address missing from `src/lib/deployment/map.ts` is refused with a 403. If you find one that people use, tell me before merging.

Set `DEPLOY_ENV` yourself, as above. The build can read Vercel's own `VERCEL_ENV` instead, but if that is ever missing the build assumes production, and preview links are then refused.

## A. Create the two new Vercel projects

Create them after the merge. A project created earlier would build the old code, which serves every section.

Do this twice, once for `beldium-compliance` and once for `beldium-money`.

1. In Vercel, choose Add New, then Project, and pick this repository.
2. Name it. Leave the root folder as the top of the repository. Copy the framework, build and install settings from the original project.
3. Add the variables below before the first build.
4. Choose Deploy. Do not add a domain yet.
5. Straight away, do section B.

| Variable | Kind | `beldium-compliance` | `beldium-money` |
|---|---|---|---|
| `DEPLOY_TARGET` | Build | `compliance` | `money` |
| `DEPLOY_ENV` (Production) | Build | `production` | `production` |
| `DEPLOY_ENV` (Preview) | Build | `preview` | `preview` |
| `VITE_API_URL` | Build, public | `https://api.beldium.com` | `https://api.beldium.com` |
| `VITE_SUPPORT_URL`, `VITE_SESSION_IDLE_MINUTES` | Build, public | Same as the original project, if set there | Same |
| `API_FORWARDER` | Build | Leave out for now | Leave out for now |
| `STAFF_STEP_UP` | Build | Leave out for now | Leave out for now |
| `API_FORWARDER_KEY` | Secret, read while running | Leave out for now | Leave out for now |
| `CLIENT_IP_HOPS` | Read while running | Leave out for now | Leave out for now |

Notes:

- Anything starting with `VITE_` ends up in the browser. Never put a secret in one.
- When Leke is ready, `API_FORWARDER_KEY` must be a different value in each project, at least 32 characters, saved in Vercel as Sensitive, for Production only.
- Vercel sets `X-Forwarded-For` to the visitor's address, so `CLIENT_IP_HOPS` is 1, which is the default.
- Changing a variable does nothing until the next build. Redeploy after each change.
- Previews from the `staging` branch must use `VITE_API_URL=https://api-staging.beldium.com`. The build stops otherwise.

If a project has the wrong target, the quickest way to see it is its own `vercel.app` address. It should send you to `compliance.beldium.com` for compliance and `finance.beldium.com` for money.

## B. Make compliance and money releases manual

All three projects build from `main`. This setting stops a new build going live by itself. Do it in `beldium-compliance` and `beldium-money`, not in the hubs project.

1. Open the project, then Settings, Environments, Production.
2. Under Branch Tracking, turn off **Auto-assign Custom Production Domains**.

From then on a push to `main` builds a staged version, and the domains keep serving the old one.

To release:

1. Open Deployments and find the staged build you want.
2. Check that the pull request checks passed on that commit.
3. Open its menu, choose Promote, check the version, and confirm.
4. Run the checks in section D for that site.

Two things to know:

- **Rolling back turns this setting off for you.** In the hubs project that means later pushes stop going live until you undo the rollback. In the other two, undoing a rollback turns automatic release back on, so turn it off again.
- A staged build uses production variables. Anything you do on it is real.

## C. Test each project before moving its domain

A production build answers only to its real addresses. Its `vercel.app` address redirects to the real domain, so you cannot click through a staged build before the domain moves. Test in these three ways instead.

**1. The automatic checks.** Every pull request builds each target and starts it as a real server. The tests send it real and forged addresses. The same thing on your Mac:

```bash
NITRO_PRESET=node-server DEPLOY_ENV=production DEPLOY_TARGET=money VITE_API_URL=https://api.beldium.com bun run build
```

```bash
DEPLOY_TARGET=money bun run test:server
```

**2. A preview.** Push a branch and open the preview link that `beldium-money` or `beldium-compliance` gives you. It opens every section of that target. Check:

| Open | `beldium-compliance` | `beldium-money` |
|---|---|---|
| `/signin` | Compliance sign in | Finance sign in |
| `/finance/operator` | Not found | Loads, or asks you to sign in |
| `/insurance/operator` | Not found | Loads, or asks you to sign in |
| `/finance/partner` | Loads, or asks you to sign in | Not found |
| `/governance/dashboard` | Loads, or asks you to sign in | Not found |
| `/export/exporter` | Not found | Not found |

Signing in on a preview link will probably fail, because the API accepts only known addresses. That is expected.

**3. The live project, before it has a domain.** Replace the address with the project's own:

```bash
curl -sI "https://beldium-money.vercel.app/signin" | grep -iE "^HTTP|^location"
```

Expected: `307` and `location: https://finance.beldium.com/signin`. If Vercel's deployment protection is on you will see its own sign in instead, so check in a browser where you are signed in to Vercel.

## D. Move one domain at a time

Order: insurance, finance, compliance. Leave at least a day between each, and do compliance at a quiet time.

Why this order: on 29 December the API refused browser calls from insurance, finance, manufacturing and marketplace, so nobody can sign in from those pages today. Moving insurance and finance puts very little at risk. Compliance is where reviewers work every day.

### The same steps each time

Before:

1. Section C passes for the target.
2. The new project has a promoted production deployment.
3. The original project is still on `DEPLOY_TARGET=all`. This is what makes rollback quick.
4. Write down the current DNS record. On 29 December every address pointed to `6c6b40b25b6c8261.vercel-dns-017.com`.

Move:

1. In the new project, open Settings, Domains, and add the domain. Vercel should say another project uses it and offer to move it. Confirm the move. Do not remove it from the original project first, because that leaves a gap.
2. Vercel gives each project its own DNS value. If it shows a new one, change the CNAME at Truehost to match. Until you know the site works, keep the old value written down.
3. Wait for the domain to show as valid, then run the checks.

The same move from a terminal, for example for insurance:

```bash
vercel domains add insurance.beldium.com beldium-money --force --confirm-name insurance.beldium.com
```

Moving a domain does not sign anyone out, because the session cookie belongs to `api.beldium.com`. Someone with a page already open may need to reload it.

Whether the old DNS value keeps working after the move, and whether there is a short gap, is UNVERIFIED. Insurance goes first partly to find out.

Roll back:

1. In the original project, open Settings, Domains, add the domain again and confirm the move back.
2. If you changed the CNAME, restore the old value.
3. Check that the page opens. The original project still serves every section, so nothing has to be rebuilt.

If the domain is right but the new version is bad, use Instant Rollback in the new project instead.

Roll back straight away if the page does not open for five minutes, if the certificate is wrong, or if someone who could sign in before cannot.

### 1. insurance.beldium.com

| Check | Expected |
|---|---|
| `https://insurance.beldium.com/` and `/signin` | Insurance pages |
| `/finance/operator`, `/insurance/partner`, `/mining/dashboard` | Not found |
| `https://finance.beldium.com/` | Still works, from the original project |
| Sign in | Does not work yet. It needs step 3 of Leke's release order |

### 2. finance.beldium.com

| Check | Expected |
|---|---|
| `https://finance.beldium.com/` and `/signin` | Finance pages |
| `/finance/partner`, `/insurance/operator`, `/governance/dashboard` | Not found |
| `https://insurance.beldium.com/` | Still works |
| The project's `vercel.app` address | Sends you to finance |
| Sign in | Does not work until step 3 of Leke's release order |

### 3. compliance.beldium.com

Have one reviewer and one Beldium staff member ready to test.

| Check | Expected |
|---|---|
| Sign in as a reviewer, open an application, open a document | Works |
| Sign in as staff, open the vetting queue | Works |
| Upload a document to an application | Works. See the note below |
| Mining, logistics, processing, export, warehousing, finance and insurance review screens | Each opens |
| `/finance/operator`, `/export/exporter`, `/marketplace/hub` | Not found |
| A certificate link, `/verify/...` | Opens without signing in |
| `https://miners.beldium.com` and `https://logistics.beldium.com` | Unchanged. Sign in on both |

Test the document upload **before** the move as well. The site's security policy lets pages call only their own address and the API, while application documents are meant to go straight to storage. Uploads may already be blocked. This is UNVERIFIED, and knowing the answer first tells you whether the move caused a problem.

### 4. Finish

After compliance has run well for a week:

1. In the original project, change `DEPLOY_TARGET` from `all` to `hubs`, for Production and Preview, and redeploy.
2. Check each hub address, and check that `/governance/dashboard` on a hub address is not found.
3. Remove `all` from the list in `.github/workflows/frontend.yml`.

After step 1, moving a domain back to the original project no longer works on its own. Set it back to `all` and redeploy first.

Until step 1 is done, the original project still contains every section and does not limit which address opens what. The split is only complete after it.

## E. Running the same three targets on AWS

Nothing in the routing or security depends on Vercel. The `node-server` build is a plain Node program that listens on `PORT`. I ran it for every target, and the tests use it. No AWS resource has been created, and the steps below have not been run on AWS.

### Layout

One load balancer, three separate services on ECS Fargate, the same way the backend runs.

| | `hubs` | `compliance` | `money` |
|---|---|---|---|
| ECS service | `beldium-web-hubs` | `beldium-web-compliance` | `beldium-web-money` |
| Image | Its own, built with its own target | Its own | Its own |
| Copies | At least 2, in different zones | At least 2, in different zones | At least 2, in different zones |
| Settings path | `/beldium-web/production/hubs/` | `/beldium-web/production/compliance/` | `/beldium-web/production/money/` |
| Secret | None | Its own `API_FORWARDER_KEY` | A different `API_FORWARDER_KEY` |
| Execution role | Reads only its own path | Reads only its own path | Reads only its own path |
| Log group | Its own | Its own | Its own |
| Release | Automatic | A person approves | A person approves |

The target is fixed when the image is built, so each target needs its own image. Setting `DEPLOY_TARGET` on a running container does nothing.

### Image

A starting point. It has not been built.

```dockerfile
FROM oven/bun:1.3.1 AS build
WORKDIR /app
COPY package.json bun.lock ./
RUN bun install --frozen-lockfile
COPY . .
ARG DEPLOY_TARGET
ARG VITE_API_URL
ARG API_FORWARDER=off
ARG STAFF_STEP_UP=off
ENV DEPLOY_TARGET=$DEPLOY_TARGET VITE_API_URL=$VITE_API_URL
ENV API_FORWARDER=$API_FORWARDER STAFF_STEP_UP=$STAFF_STEP_UP
ENV DEPLOY_ENV=production NITRO_PRESET=node-server
RUN bun run build

FROM node:22-slim
WORKDIR /app
COPY --from=build /app/.output ./.output
USER node
ENV PORT=3000
EXPOSE 3000
CMD ["node", ".output/server/index.mjs"]
```

Never pass `API_FORWARDER_KEY` as a build argument. It would stay in the image. Give it to the task from Parameter Store or Secrets Manager.

### Load balancer

- One target group per service. Health check path `/healthz`, expected answer 200. It works without a real hostname, which health checks do not send.
- One rule per hostname, pointing at its service. The default rule returns a fixed 404.
- Redirect HTTP to HTTPS.
- Pass the original `Host` header through. The app decides everything from it.
- `CLIENT_IP_HOPS` is 1 behind the load balancer alone, and 2 if CloudFront is added in front of it. A wrong value gives the API the wrong visitor address, so test it.
- If CloudFront is used, cache only `/assets/*`. Pages already say `private, no-store`.
- Each service's security group accepts traffic only from the load balancer.

### Permissions and releases

- One deploy role per target. The hubs role cannot change the compliance or money service.
- The services need no access to the database, storage or queues. They only call the API over HTTPS.
- Use a GitHub environment for each target. Give compliance and money a required reviewer. Check that your GitHub plan offers this for the repository.
- Keep at least the last ten images, so rolling back means pointing the service at the previous one.
- Turn on the ECS deployment circuit breaker with automatic rollback.

Move to AWS with the same order as section D. Test each service first by asking the load balancer for the real hostname, before changing DNS:

```bash
curl -sI --connect-to finance.beldium.com:443:LOAD_BALANCER_ADDRESS:443 https://finance.beldium.com/signin
```

This is also better than Vercel for testing, because the real hostname can be tried before DNS changes. To roll back, point the CNAME at Vercel again. Lower its TTL to 60 seconds a day earlier.

Six small tasks and a load balancer have a monthly cost. Price it at calculator.aws and get approval before creating anything.

## F. What is still shared

Three deployments keep a bad release or an overload in one group from taking the others down. They do not separate what sits behind them.

| Shared | If it fails | What the split changes |
|---|---|---|
| Backend API, `api.beldium.com` | Every site opens, but nobody can sign in, load data or save. Mining and logistics too | Nothing |
| Database | Same as above | Nothing |
| Cache and queue (Redis) | Rate limits, background jobs and emails can stop | Nothing |
| File storage | Documents cannot be uploaded or opened | Nothing |
| Session, until Leke's changes are live | A stolen hub session also works on compliance and finance | Nothing yet. This is the biggest remaining gap |
| Domain and DNS at Truehost | Every address can stop working | Nothing |
| Vercel account, until AWS | Every site, and anyone with account access can change all three | Separate services and roles on AWS fix this |
| This repository and its shared code | A mistake in shared code reaches all three, but compliance and money only when you promote it | The manual release is the protection |

If only one deployment fails, the other two keep working. Links from them to the failed site will not open.

To separate the backend as well would need its own plan: at least two API copies in different zones, a standby database, and later a separate service for money. That is for Leke and is not part of this work.

## What the tests cover

| Command | What it proves |
|---|---|
| `bun run lint` | Hub, compliance and money code do not import each other |
| `bun run test` | The address map, the guard, the forwarder, the import rule, and that a build stops without a valid target |
| `bun run test:server` | A built target, running as a real server, opens only its own pages, refuses other addresses, and never lets a page be cached |

Five tests are marked pending. They cover a hub session being refused on compliance and money, a finance session on insurance, and the code before a decision. They need the backend changes first.
