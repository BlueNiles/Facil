# Fácil 0.7 — Free Workers AI tutor (private beta)
This separate Cloudflare Worker connects the existing Fácil frontend to real generative AI. It works with the already installed 0.6.2 website; no edits to GitHub website files are necessary.

## Remain on the free plan
Create a free Cloudflare account. Keep the Workers Free plan; do not upgrade or add prepaid AI Gateway credits. The configured Gemma 4 model is available on Workers AI Free. Cloudflare provides 10,000 Neurons/day across the account, after which requests fail on Free; the SQLite Durable Object also has a free allocation. This gateway reserves a global maximum of 20 model requests per UTC day. The request cap is not a guarantee of capacity: the AI allowance may expire sooner. No OpenAI account or key is required.
See https://developers.cloudflare.com/workers-ai/platform/pricing/ and https://developers.cloudflare.com/durable-objects/platform/pricing/.

## Deploy from Terminal (Mac)
1. Install Node.js LTS and create/sign into a free Cloudflare account.
2. Extract the backend ZIP. Open Terminal, type `cd ` (include the space), drag the extracted backend folder into Terminal, and press Return. Confirm `ls` lists worker.mjs and wrangler.toml.
3. Run `npx wrangler login`; answer yes to installing Wrangler if prompted, then authorize the Cloudflare login in your browser.
4. Run `npx wrangler deploy`. Keep Workers Free. If prompted, create your free workers.dev subdomain. Stop if any paid upgrade is requested. Record the resulting HTTPS Worker URL.
5. Generate a private access token: `openssl rand -hex 32`. Save it privately. Run `npx wrangler secret put TUTOR_ACCESS_TOKEN` and paste the generated token when prompted. Do not put the token in GitHub or share it in chat.
6. Open the Fácil website, choose Fácil tutor, then select AI tutor (private beta). Enter the deployed HTTPS URL plus /tutor and your private access token. Click Connect, then ask a short non-sensitive Spanish question. The browser keeps the token/session in page memory only.
7. The free offline reference mode remains available when the quota runs out or the backend is unavailable.

Requests and recent chat are sent to Cloudflare for inference. Do not send sensitive information. The backend validates requests and requires the private token, limits request size, and reserves a daily quota before invoking AI. Keep the token private; this is not ready for unrestricted public access. The Worker does not log prompts or tokens explicitly. Do not deploy on a paid plan if you want to avoid charges.

## Verify
From the full project root, run `node --test tests/worker.test.mjs`. This uses a mocked Workers AI binding, not live inference. Deployment and the live account/model still need verification.

## Automatic Javier course audio (1.1)

The current eight files in GitHub Pages remain the first choice for playback.
The Worker automatically generates the remaining fixed public queue at most one
recording per hour, from 00:00 through 15:00 UTC, at most 16 attempts/day.
It shares the existing 20-call / 1200-character daily voice quota. The scheduler
pauses for the current UTC day on quota exhaustion or three consecutive failures.
Its separate SQLite Durable Object instance stores verified MP3s and the cursor.
No new bindings, migrations, external secrets, or paid service are required.
Do not reorder or remove the entries in course-audio-queue.mjs; append only.

Read progress via GET /course-audio/manifest. The recording URLs are
/course-audio/<sha256>.mp3 and require no tutor token or model inference.
Generation has no public endpoint. To pause, set COURSE_AUDIO_AUTO = "false" in
wrangler.toml and deploy; stored audio stays available. Keep the Cloudflare
account on the Free plan to avoid usage charges; Cloudflare quotas are shared
across the account. Verify the existing TUTOR_ACCESS_TOKEN is still configured
after deployment without exposing its value. Stop running the older manual
builder once scheduled generation starts to avoid duplicate generation.

Local mock tests: node tests/course-audio.test.mjs and
node tests/course-playback.test.mjs (from the repository root).
