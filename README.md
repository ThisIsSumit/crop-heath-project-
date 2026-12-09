# Phal Swasthya Saathi · फल स्वास्थ्य साथी

A bilingual (English / हिंदी) fruit disease guide for the orchard growers of Himachal Pradesh.
A grower picks a crop and the affected plant part, uploads a photo, and gets a report with
symptoms, causes, management practices and sources, all read from the database.

> **Prototype notice.** No image recognition model runs yet. The scanner uses a clearly
> labelled **demo provider** that picks a disease from the database records for the chosen crop
> and plant part. Every result is marked "Demo result" and the confidence figure is simulated.
> The diagnosis service is pluggable, so a real model can replace the demo without changing
> the API or UI (see [Connecting a real model](#connecting-a-real-model)).

## Contents

- [Stack](#stack)
- [Quick start (local)](#quick-start-local)
- [Database setup (Supabase)](#database-setup-supabase)
- [Seeding](#seeding)
- [Deployment (Bolt.new hosting)](#deployment-boltnew-hosting)
- [Environment variables](#environment-variables)
- [Project structure](#project-structure)
- [API reference](#api-reference)
- [Connecting a real model](#connecting-a-real-model)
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
npm run db:seed             # load 23 crops and 28 diseases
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

- loads 23 crops from [prisma/data/crops.ts](prisma/data/crops.ts),
- loads 28 diseases with symptoms, causes, management and sources from
  [prisma/data/diseases-temperate.ts](prisma/data/diseases-temperate.ts) and
  [prisma/data/diseases-subtropical.ts](prisma/data/diseases-subtropical.ts),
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
   `DIAGNOSIS_PROVIDER` (value `mock`). Do not paste them into source files.
4. Build command: `npm run build`. Bolt.new detects Next.js and serves the output itself.
5. Deploy, then open `/api/crops` on the live site. It should return 23 crops.

Notes for serverless hosts (Bolt.new deploys run on Netlify):

- `prisma/schema.prisma` already lists `binaryTargets = ["native", "rhel-openssl-3.0.x"]`, so the
  Prisma engine works on the host's Linux runtime.
- Photos are resized in the browser to at most 1600 px before upload, and the server accepts at
  most **5 MB** per upload to stay under the host's request body limit. Growers can pick photos
  up to 15 MB; they are shrunk before sending.
- The same build also works on Vercel or any Node host with `npm run build && npm start`.

## Environment variables

See [.env.example](.env.example). `.env` is in `.gitignore`; never commit it.

| Variable | Required | Purpose |
|---|---|---|
| `DATABASE_URL` | Yes | Runtime connection (Supabase transaction pooler, port 6543, `pgbouncer=true`) |
| `DIRECT_URL` | Yes | Migration connection (session pooler or direct, port 5432) |
| `DIAGNOSIS_PROVIDER` | No | Diagnosis engine id. Defaults to `mock`, the only engine in this prototype |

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
  diagnosis/             provider contract, mock provider, image checks, diagnosis service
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
| `POST /api/diagnose` | `multipart/form-data` with `image`, `cropSlug`, `affectedPart` (`LEAF`, `FRUIT`, `STEM`, `BRANCH`, `ROOT`, `OTHER`). Returns `{ diagnosis: { id } }` | 201, 400, 404, 413, 415 |
| `GET /api/diagnoses` | This browser's recent diagnoses | 200 |
| `GET /api/diagnoses/[id]` | One diagnosis report | 200, 404 |
| `DELETE /api/diagnoses/[id]` | Delete one of this browser's diagnoses | 204, 403, 404 |
| `GET /api/diagnoses/[id]/image` | The uploaded photo | 200, 404 |

A database that cannot be reached returns `503 DB_UNAVAILABLE`. Uploads are checked by file
type, size and the file's actual bytes (JPG, PNG and WEBP only).

## Connecting a real model

The diagnosis engine sits behind one interface, `DiagnosisProvider` in
[lib/diagnosis/types.ts](lib/diagnosis/types.ts):

```ts
interface DiagnosisProvider {
  id: string;
  isDemo: boolean;                     // false for a real model
  analyze(input: DiagnosisInput): Promise<DiagnosisOutput>;
}
```

`analyze` receives the image bytes, the crop, the plant part and the candidate diseases seeded for
that crop. It returns a primary match (a disease id and a confidence from 0 to 1) and alternatives.

1. Create `lib/diagnosis/<name>-provider.ts` that calls your model or vision API and maps its
   labels to the disease ids in the database.
2. Register it in [lib/diagnosis/providers.ts](lib/diagnosis/providers.ts).
3. Set `DIAGNOSIS_PROVIDER=<name>`.

With `isDemo: false`, the demo badges, banner and "simulated" wording are replaced by plain
model labels (`diagnosis.model` in the dictionaries). Do this only once the model has
been validated on photos from Himachal orchards. Each saved diagnosis records which provider
produced it.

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

- Scan results are simulated (see the notice at the top).
- 9 of the 23 crops (kiwi, litchi, orange, galgal, amla, almond, persimmon, loquat, pecan) have no
  disease records yet. The app says so instead of showing a result.
- 6 diseases have no photo of their own and show the crop photo, labelled "No disease photo yet".
- There are no accounts. History is tied to one browser through an anonymous cookie, so clearing
  cookies hides past scans from that browser.
- Uploaded photos are stored in Postgres. For heavy use, move them to Supabase Storage.
