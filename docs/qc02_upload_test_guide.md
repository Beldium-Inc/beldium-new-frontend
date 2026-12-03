# QC-02 test guide: document uploads straight to S3

What changed: application documents now go from the browser straight to S3,
with a progress bar, a plain reason when an upload fails, and a Retry button.
Before, slow uploads timed out on the server and showed "Cannot reach the
Beldium API".

Pull requests: Beldium-Inc/beldium-backend#52 and Beldium-Inc/beldium-new-frontend#82.

## 1. Put it on staging (engineer)

The staging bucket only accepts uploads from `localhost`, so staging is tested
with the frontend running on your own machine against the staging API.

1. Let staging accept the local Q&C site. Staging's API only allows
   `http://localhost:8080` today, and the Q&C flow runs on
   `http://qualitycontrol.localhost:8080`. Add it to both staging settings
   (the S3 bucket already allows it):

   ```bash
   for name in CORS_ALLOWED_ORIGINS COMPLIANCE_PORTAL_ORIGINS; do
     current=$(aws ssm get-parameter --name /beldium/staging/$name --with-decryption --query Parameter.Value --output text)
     aws ssm put-parameter --name /beldium/staging/$name --type SecureString --overwrite --value "$current,http://qualitycontrol.localhost:8080"
   done
   ```

   The API reads these when it starts, so do this before the deploy below.
2. Deploy the backend branch to staging: merge `fix/qc02-direct-uploads` into
   the backend `staging` branch and push. The deploy workflow runs the
   migration. Wait for it to go green.
3. Check it is live: `https://be-0499d85584774173bbcae504f175781a.ecs.us-east-1.on.aws/health/`
   answers 200.
4. Run the frontend from the `fix/qc02-direct-uploads` branch:

   ```bash
   VITE_API_URL=https://be-0499d85584774173bbcae504f175781a.ecs.us-east-1.on.aws bun run dev
   ```

5. Open `http://qualitycontrol.localhost:8080` (the Q&C site) in Chrome.

## 2. Things to have ready

- A real PDF under 10 MB.
- A JPG or PNG photo.
- A file over 10 MB (any large PDF or photo).
- A fake PDF: take any `.txt` file and rename it to `fake.pdf`.

## 3. Tests

Open Chrome DevTools before you start: **Network** tab, tick **Preserve log**.

| # | Do this | You should see |
|---|---|---|
| 1 | Register a new Q&C organisation account, fill the steps up to **Documents**. | Each step saves as before. |
| 2 | Upload the real PDF for "CAC / Organisation Registration". | A bar: "Preparing upload", "Uploading N%", "Checking the file", then a green "uploaded" message. The row shows the file name and "Submitted". In Network: a request to `documents/uploads/`, a POST to `beldium-staging-uploads.s3.amazonaws.com`, then `.../complete/`. |
| 3 | Reload the page. Sign out and sign in again. | The document is still listed with its file name. |
| 4 | Pick three files for three different rows quickly. | They upload one after another ("Waiting to upload" on the others). All three finish. |
| 5 | Click **Replace** on the first row and pick the photo. | The row now shows the photo's name. There is still only one document for that row. |
| 6 | Upload the file over 10 MB. | Refused straight away: "It is larger than 10 MB...". Nothing is sent. |
| 7 | Upload `fake.pdf`. | It uploads, then "Checking the file" fails with "The file's contents do not match its type...". Retry and Dismiss buttons appear. The row is unchanged. |
| 8 | Slow connection: DevTools, Network, change "No throttling" to **Slow 3G**. Upload the real PDF. | The percentage climbs slowly and finishes. No "Cannot reach the Beldium API". While it runs, open another tab of the app: it still loads normally. |
| 9 | Dropped connection: start an upload on Slow 3G, then switch the throttle to **Offline** halfway. | "The connection dropped..." or, after a minute, "The upload stopped making progress...". Switch back to **No throttling** and click **Retry**: it finishes. Your other answers are all still there. |
| 10 | Reviewer side: sign in as a Q&C operator on staging and open this application. | The uploaded documents open and show "Submitted", not "Verified". |

Set the throttle back to **No throttling** when done.

## 4. Engineer checks after testing

- No worker timeouts in the staging logs since the deploy:

  ```bash
  aws logs filter-log-events --log-group-name /ecs/beldium-staging --filter-pattern '"WORKER TIMEOUT"' --start-time $(($(date +%s) - 7200))000 --query 'events[].message' --output text
  ```

  Expect no output.

- The files are in the bucket:

  ```bash
  aws s3 ls s3://beldium-staging-uploads/compliance/documents/ --recursive | tail
  ```

## 5. If something fails

Send the engineer: the test number, the message shown, the time, and a
screenshot of the failed row in the Network tab with its Response tab. Do not
send tokens, cookies or the document itself.

Switch the new path off without a deploy by setting `DIRECT_UPLOADS_ENABLED=false`
for the web service; uploads then go through the API as before.
