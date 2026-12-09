# Phal Swasthya Saathi · फल स्वास्थ्य साथी

A bilingual (English / हिंदी) fruit disease guide for the orchard growers of Himachal Pradesh.
A grower picks a crop and the affected plant part, uploads a photo, and gets a report with
symptoms, causes, management practices and sources, all read from the database.

> **How identification works.** With a free `GEMINI_API_KEY` from Google AI Studio, the scanner
> sends the photo to Google's Gemini vision model on its free tier, so the whole project can run at
> zero cost. (A paid `ANTHROPIC_API_KEY` for Claude works too.) The model only chooses among the
> diseases recorded in the database for the selected crop, and describes what it sees in English
> and Hindi. It gives no treatment advice: symptoms, causes and management always come from the
> database records. Without any key, the app falls back to a clearly labelled **demo provider**
> whose results are marked "Demo result" with a simulated confidence. AI results are suggestions,
> not a confirmed diagnosis, and the app tells growers to confirm with a horticulture expert.

## Contents

- [Stack](#stack)
- [Quick start (local)](#quick-start-local)
- [Database setup (Supabase)](#database-setup-supabase)
- [Seeding](#seeding)
- [Deployment (Bolt.new hosting)](#deployment-boltnew-hosting)
- [Environment variables](#environment-variables)
- [Project structure](#project-structure)
- [API reference](#api-reference)
- [Image identification](#image-identification)
- [Data, sources and image credits](#data-sources-and-image-credits)
- [Known limitations](#known-limitations)

## Stack

Next.js 16 (App Router, Route Handlers) · TypeScript · Tailwind CSS v4 · shadcn/ui components
(Radix) · Framer Motion · Lucide React · React Hook Form + Zod · Prisma ORM · Supabase PostgreSQL.

## Quick start (local)

Requirements: Node.js 20.9 or newer and a PostgreSQL database (Supabase, or local Postgres for development).

```bash
npm install                 # also runs `prisma generate`
cp .env.example .env        # then fill in DATABASE_URL and DIRECT_URL
npm run db:deploy           # create the tables
npm run db:seed             # load 34 crops and 51 diseases
npm run dev                 # http://localhost:3000
```

For a quick local database with Docker:

```bash
docker run -d --name phal-saathi-pg -e POSTGRES_PASSWORD=devpass -e POSTGRES_DB=phal_saathi -p 5432:5432 postgres:16
# .env
# DATABASE_URL="postgresql://postgres:devpass@localhost:5432/phal_saathi"
# DIRECT_URL="postgresql://postgres:devpass@localhost:5432/phal_saathi"
```

Useful scripts:

| Script | What it does |
|---|---|
| `npm run dev` | Development server |
| `npm run build` | `prisma generate` then a production build |
| `npm start` | Serve the production build |
| `npm run typecheck` | TypeScript check without emitting |
| `npm run db:migrate` | Create a new migration while developing (`prisma migrate dev`) |
| `npm run db:deploy` | Apply existing migrations (`prisma migrate deploy`) |
| `npm run db:seed` | Load or refresh the crop and disease data (safe to run again) |
| `npm run db:studio` | Browse the data in Prisma Studio |

## Database setup (Supabase)

1. Create a project at [supabase.com](https://supabase.com). Save the database password.
2. Open **Project Settings → Database → Connection string** (or the **Connect** button).
3. Copy the **Transaction pooler** string (port **6543**) into `DATABASE_URL` and add
   `?pgbouncer=true&connection_limit=1` to the end. This is the connection the app uses at runtime;
   the pooler keeps serverless functions from running out of connections.
4. Copy the **Session pooler** string (port **5432**), or the direct connection, into `DIRECT_URL`.
   Prisma uses it only for migrations, which do not work through pgbouncer.
5. Run the migrations and the seed from your machine:

   ```bash
   npm run db:deploy
   npm run db:seed
   ```

The schema is in [prisma/schema.prisma](prisma/schema.prisma) and the migrations are in
[prisma/migrations/](prisma/migrations/). The tables are `Crop`, `Disease`, `Symptom`,
`Management`, `Source`, `Diagnosis` and `DiagnosisImage` (uploaded photos, kept apart from the
diagnosis rows so lists stay light).

The app talks to Postgres only through Prisma on the server, so Row Level Security is not
needed for the app itself. If you expose the Supabase REST API for other uses, enable RLS on
these tables first.

## Seeding

```bash
npm run db:seed
```

The seed ([prisma/seed.ts](prisma/seed.ts)) upserts everything, so it is safe to run again after
editing the data. It:

- loads 34 crops from [prisma/data/crops.ts](prisma/data/crops.ts), following the fruit list in the
  HP Department of Horticulture's 2024-25 area statement,
- loads 51 diseases with symptoms, causes, management and sources from
  [prisma/data/diseases-temperate.ts](prisma/data/diseases-temperate.ts),
  [prisma/data/diseases-subtropical.ts](prisma/data/diseases-subtropical.ts) and
  [prisma/data/diseases-more.ts](prisma/data/diseases-more.ts),
- attaches image credits from [prisma/data/image-credits.json](prisma/data/image-credits.json),
- removes diseases that are no longer in the data files (their past diagnoses are kept, with the
  disease link cleared).

To add a disease, add an entry to one of the disease files (English and Hindi for every text,
at least one real source URL) and run the seed again.

## Deployment (Bolt.new hosting)

The app is a standard Next.js project with no Vite, so Bolt.new can build and host it as is.

1. Set up the Supabase database and run `npm run db:deploy` and `npm run db:seed` once from
   your machine (see above). The build does not run migrations.
2. Import the project into Bolt.new (upload the folder or connect the Git repository).
3. In the deployment settings, add the environment variables `DATABASE_URL`, `DIRECT_URL` and
   `GEMINI_API_KEY` (leave the key out to run in demo mode). Do not paste them into source files.
4. Build command: `npm run build`. Bolt.new detects Next.js and serves the output itself.
5. Deploy, then open `/api/crops` on the live site. It should return 34 crops. `GET /api/diagnose`
   returns `{"provider":{"isDemo":false}}` when real identification is active.

Notes for serverless hosts (Bolt.new deploys run on Netlify):

- `prisma/schema.prisma` already lists `binaryTargets = ["native", "rhel-openssl-3.0.x"]`, so the
  Prisma engine works on the host's Linux runtime.
- Photos are resized in the browser to at most 1600 px before upload, and the server accepts at
  most **4 MB** per upload to stay under the host's request body limit. Growers can pick photos
  up to 15 MB; they are shrunk before sending.
- A vision call usually takes a few seconds. Each attempt times out after 25 seconds (two attempts
  at most), and `/api/diagnose` declares `maxDuration = 60`. On Netlify, raise the synchronous
  function limit in the site settings if scans time out.
- Any Node host works with `npm run build && npm start`.

### Deploying on Vercel

1. Import the GitHub repository into Vercel. It detects Next.js.
2. In Project Settings → Environment Variables, add `DATABASE_URL` (Supabase transaction pooler,
   port 6543, with `?pgbouncer=true`), `DIRECT_URL` (session pooler, port 5432) and
   `GEMINI_API_KEY`, all with your real password and key. Tick Production and Preview.
3. Vercel runs the `vercel-build` script, which applies migrations (`prisma migrate deploy`) and
   loads the crop and disease data (`prisma db seed`, safe to re-run) before `next build`. No manual
   database step is needed. Every push to `main` deploys again.
4. `vercel.json` pins functions to Singapore (`sin1`), next to a Supabase project in
   `ap-southeast-1`. Change it if your database lives elsewhere.

## Environment variables

See [.env.example](.env.example). `.env` is in `.gitignore`; never commit it.

| Variable | Required | Purpose |
|---|---|---|
| `DATABASE_URL` | Yes | Runtime connection (Supabase transaction pooler, port 6543, `pgbouncer=true`) |
| `DIRECT_URL` | Yes | Migration connection (session pooler or direct, port 5432) |
| `GEMINI_API_KEY` | For free real identification | Free Google AI Studio key. Server side only; never expose it with a `NEXT_PUBLIC_` prefix |
| `GEMINI_MODEL` | No | Gemini model. Defaults to `gemini-3.8-flash` (free tier) |
| `ANTHROPIC_API_KEY` | No (paid alternative) | Claude API key, used when no Gemini key is set |
| `CLAUDE_MODEL` | No | Claude model. Defaults to `claude-opus-5-5` |
| `DIAGNOSIS_PROVIDER` | No | `auto` (default): Gemini if its key is set, else Claude if its key is set, else demo. `gemini`, `claude` or `mock` force one |

## Project structure

```
app/                     Pages (thin server wrappers) and API route handlers
  api/                   crops, diseases, diagnose, diagnoses
components/
  ui/                    shadcn/ui style primitives
  layout/                header, footer, language toggle
  home/ scanner/ crops/ diseases/ diagnosis/ about/ shared/
lib/
  api/                   error handling, response helpers, anonymous client key, browser fetch hooks
  db/                    Prisma queries (server only)
  diagnosis/             provider contract, Gemini, Claude and demo providers, image checks, diagnosis service
  i18n/                  English and Hindi dictionaries, language provider
  validation/            Zod schemas shared by client and server
  image/                 in-browser photo checks and resizing
prisma/                  schema, migrations, seed and seed data
public/images/           openly licensed crop, disease and site photos
```

How the layers fit:

- **Pages** render client components, which load every record through the API
  (`lib/api/client.ts`). No dataset lives in a frontend component.
- **Route handlers** validate input with Zod, call `lib/db` or `lib/diagnosis`, and return JSON.
  All errors pass through `withErrorHandling` and come back as `{ error: { code, message } }`.
- **Language** is kept in `localStorage` (`pss-lang`) and mirrored to a cookie so the server
  renders the right language with no flash. It is the only thing stored in the browser.
- **History without accounts.** The first scan sets an anonymous, httpOnly `pss_client` cookie.
  Diagnoses are saved in the database with that key, so the "Recent scans" list and delete
  button only show a browser its own scans. Anyone with a report link can view it; only the
  browser that made it can delete it.

## API reference

All responses are JSON. Errors look like `{ "error": { "code": "NOT_FOUND", "message": "..." } }`.

| Method and path | Description | Notable statuses |
|---|---|---|
| `GET /api/crops?q=&category=` | All crops with disease counts. `category`: `TEMPERATE`, `SUBTROPICAL`, `NUTS_AND_OTHERS` | 200, 400 |
| `GET /api/crops/[slug]` | One crop with its diseases | 200, 404 |
| `GET /api/diseases?q=&crop=&category=&ids=&limit=` | Diseases plus counts per category. `category`: `FUNGAL`, `BACTERIAL`, `VIRAL`, `PEST`, `OTHER` | 200, 400 |
| `GET /api/diseases/[id]` | Full record: symptoms, causes, management, sources, related | 200, 404 |
| `GET /api/diagnose` | Which mode is active: `{ provider: { isDemo } }` | 200 |
| `POST /api/diagnose` | `multipart/form-data` with `image`, `cropSlug`, `affectedPart` (`LEAF`, `FRUIT`, `STEM`, `BRANCH`, `ROOT`, `OTHER`). Returns `{ diagnosis: { id } }` | 201, 400, 404, 413, 415, 503 |
| `GET /api/diagnoses` | This browser's recent diagnoses | 200 |
| `GET /api/diagnoses/[id]` | One diagnosis report | 200, 404 |
| `DELETE /api/diagnoses/[id]` | Delete one of this browser's diagnoses | 204, 403, 404 |
| `GET /api/diagnoses/[id]/image` | The uploaded photo | 200, 404 |

A database that cannot be reached returns `503 DB_UNAVAILABLE`. Uploads are checked by file
type, size and the file's actual bytes (JPG, PNG and WEBP only).

## Image identification

The diagnosis engine sits behind one interface, `DiagnosisProvider` in
[lib/diagnosis/types.ts](lib/diagnosis/types.ts). Three providers are registered in
[lib/diagnosis/providers.ts](lib/diagnosis/providers.ts). The prompt, answer schema and result
checks are shared in [lib/diagnosis/vision-common.ts](lib/diagnosis/vision-common.ts).

- **`gemini`** ([lib/diagnosis/gemini-provider.ts](lib/diagnosis/gemini-provider.ts)), the free
  option. It sends the photo, the crop, the plant part and the documented symptoms of that crop's
  diseases to Gemini and asks for a JSON answer that is validated before use. Requests are sent with
  `store: false`, and it retries at most once so a grower hears quickly when the daily quota is used up.
- **`claude`** ([lib/diagnosis/claude-provider.ts](lib/diagnosis/claude-provider.ts)) sends the photo,
  the crop, the plant part and the documented symptoms of that crop's diseases to Claude, and asks
  for a structured answer. Every disease id it returns is checked against the database; an unknown
  id is treated as "no confident match". Server-side fallback (`fallbacks: "default"`) is enabled,
  so if a safety classifier declines a request it is retried on Anthropic's recommended fallback
  model. A refusal or API failure returns `503 DIAGNOSIS_UNAVAILABLE` and saves nothing.
- **`mock`** ([lib/diagnosis/mock-provider.ts](lib/diagnosis/mock-provider.ts)) is the demo, used when
  no key is configured.

Each saved diagnosis has one of these outcomes, and the report page shows a matching screen:

| Outcome | Meaning |
|---|---|
| `MATCH` | One recorded disease fits; the report shows its full database record and the model's confidence |
| `NO_MATCH` | Damage is visible but no recorded disease fits confidently; possibilities to compare are listed |
| `HEALTHY` | No disease signs in the photo |
| `UNCLEAR_PHOTO` | Wrong crop or part, or too blurred, dark or distant to judge |
| `NO_RECORDS` | The crop has no disease records yet, so nothing is suggested |

### Getting a free Gemini key (zero cost)

1. Sign in at [aistudio.google.com](https://aistudio.google.com) with a Google account.
2. Choose **Get API key** and create a key. No billing account is needed for the free tier.
3. Put it in `.env` as `GEMINI_API_KEY="..."` (and in your host's environment settings), then
   restart the app. `GET /api/diagnose` should now return `{"provider":{"isDemo":false}}`.

Things to know about the free tier: it has daily request limits (when they run out, scans show a
"try again later" message), and Google states that free-tier content may be used to improve its
products. Check the current terms on Google's pricing page before going public, and tell growers
in your own words that photos are processed by Google.

For Claude instead (paid): set `ANTHROPIC_API_KEY` from the Claude Console (or run `ant auth login`
for local use). Each saved diagnosis records which provider produced it.

## Data, sources and image credits

- Disease information is summarised from public extension sources, including the HP Department of
  Horticulture spray schedules (eUdyan), Dr. YS Parmar University of Horticulture and Forestry
  (Nauni), the TNAU Agritech Portal, the EPPO Global Database, the RHS, UC IPM and the University of
  Minnesota Extension. Each disease lists its own sources in the app.
- **No pesticide doses or spray schedules are given.** Chemical control entries tell growers to
  follow the current official HP schedule and the product label, and to consult a horticulture
  officer or Krishi Vigyan Kendra.
- Hindi text is written for this prototype and should be reviewed by a native speaker with
  horticulture knowledge before public use.
- Photos come from Wikimedia Commons under open licences. The author, licence and source page of
  each photo are stored with its record and shown in the app (About page → Photo credits).

## Known limitations

- Without `GEMINI_API_KEY` (or `ANTHROPIC_API_KEY`), scan results are simulated demo results. With a key, results are AI
  suggestions that can be wrong; the model has not been validated on photos from Himachal orchards.
- The model can only suggest diseases that are in the database. A disease missing from the records
  shows up as "no confident match" at best.
- 2 of the 34 crops (karonda, persimmon) have no disease records, because no crop-specific source
  was found. The app says so instead of showing a result. "Deon" from the official list is left out
  because its identity could not be confirmed.
- 18 diseases have no photo of their own and show the crop photo, labelled "No disease photo yet".
- There are no accounts. History is tied to one browser through an anonymous cookie, so clearing
  cookies hides past scans from that browser.
- Uploaded photos are stored in Postgres. For heavy use, move them to Supabase Storage.
