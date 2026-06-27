# Active Ad Spy — Ad Intelligence Dashboard

A production-ready MVP for discovering and analyzing active ads across Meta and TikTok.

## Features

- Search ads by keyword, country, and platform (Meta / TikTok / All)
- Filter by ad status (Active / Inactive / All) and date range
- Ad cards with intelligence reports (performance signals, running duration, data confidence)
- Saved search history with persistent results
- CSV export of all normalized ad data
- Provider architecture — plug in official APIs when you have access
- Mock provider for development (realistic fake data, no API keys needed)
- Settings page showing API key status (keys never exposed to browser)

## Tech Stack

- **Next.js 15** (App Router, TypeScript)
- **Tailwind CSS v4** with shadcn/ui components
- **PostgreSQL** + **Prisma ORM** (v7, driver adapter)
- **Zod** for input validation
- **date-fns** for date math

## Quick Start

### 1. Clone and install

```bash
git clone <repo>
cd revana-app
npm install
```

### 2. Set up the database

```bash
# Create the database (adjust user/password as needed)
createdb active_ad_spy
```

### 3. Configure environment

```bash
cp .env.example .env
# Edit .env and set DATABASE_URL
```

Minimum `.env` for development (mock data, no API keys needed):

```env
DATABASE_URL="postgresql://user:password@localhost:5432/active_ad_spy"
USE_MOCK_PROVIDERS="true"
```

### 4. Run migrations

```bash
npx prisma migrate dev
npx prisma generate
```

### 5. Start the dev server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

---

## Connecting Real API Providers

### Meta Ad Library API

1. Apply for access at [developers.facebook.com/docs/graph-api/reference/ads_archive/](https://developers.facebook.com/docs/graph-api/reference/ads_archive/)
2. Get your access token
3. Add to `.env`:
   ```env
   META_ACCESS_TOKEN="your_token_here"
   USE_MOCK_PROVIDERS="false"
   ```
4. Open `lib/providers/meta-official-provider.ts` and follow the `TODO` comments to uncomment the API request

### TikTok Commercial Content API

1. Apply at [developers.tiktok.com/products/commercial-content-api/](https://developers.tiktok.com/products/commercial-content-api/)
2. Get your access token
3. Add to `.env`:
   ```env
   TIKTOK_ACCESS_TOKEN="your_token_here"
   USE_MOCK_PROVIDERS="false"
   ```
4. Open `lib/providers/tiktok-official-provider.ts` and follow the `TODO` comments to uncomment the API request

---

## Provider Architecture

```ts
interface AdDataProvider {
  name: string;
  platform: "META" | "TIKTOK" | "OTHER";
  searchAds(input: SearchAdsInput): Promise<NormalizedAd[]>;
  isAvailable(): boolean;
}
```

All providers normalize results into `NormalizedAd`. Unavailable metrics are returned as `null` and displayed as "Not available from this source" in the UI. New providers can be registered in `lib/providers/registry.ts`.

---

## API Routes

| Method | Path | Description |
|--------|------|-------------|
| `POST` | `/api/search` | Run a search (validates input, calls providers, persists results) |
| `GET` | `/api/searches` | List saved search runs |
| `GET` | `/api/export/[searchRunId]` | Download CSV export of a saved search |
| `GET` | `/api/settings` | API key and provider status (never exposes key values) |

---

## Performance Signal Logic

| Signal | Criteria |
|--------|----------|
| Very strong | Active + 60+ days |
| Strong | Active + 30-59 days |
| Testing | Active + 7-29 days |
| Weak / New test | Active + < 7 days |
| Historical | Inactive |

Signals are adjusted with notes when reach/impression data is or is not available.

---

## Data Availability Notice

Not every platform exposes all metrics. The app **never fakes unavailable data**. When a metric (reach, impressions, views, spend, likes, comments, shares, engagement rate) is not provided by the data source, it is displayed as:

> "Not available from this source"

---

## Environment Variables

| Variable | Required | Description |
|----------|----------|-------------|
| `DATABASE_URL` | Yes | PostgreSQL connection string |
| `USE_MOCK_PROVIDERS` | No | Set to `true` to force mock data |
| `META_ACCESS_TOKEN` | No | Meta Ad Library API access token |
| `TIKTOK_ACCESS_TOKEN` | No | TikTok Commercial Content API token |

---

## Project Structure

```
lib/
  providers/
    types.ts                    Provider interface and NormalizedAd type
    mock-provider.ts            Realistic mock data for development
    meta-official-provider.ts   Meta Ad Library API skeleton (with TODOs)
    tiktok-official-provider.ts TikTok API skeleton (with TODOs)
    registry.ts                 Provider selection and search orchestration
  utils/
    signal.ts                   Performance signal calculation
    csv.ts                      CSV export utility
  db.ts                         Prisma client singleton
  validations.ts                Zod schemas and country list

app/
  page.tsx                      Dashboard homepage with search
  search/[id]/page.tsx          Saved search result view
  settings/page.tsx             API key status page
  api/
    search/route.ts             POST /api/search
    searches/route.ts           GET /api/searches
    export/[id]/route.ts        GET /api/export/:id
    settings/route.ts           GET /api/settings

components/
  AdCard.tsx                    Ad card with intelligence report
  SearchForm.tsx                Search filters form
  ResultsPanel.tsx              Results grid with stats
  SavedSearchesSidebar.tsx      Saved search history sidebar
  ui/                           shadcn/ui base components

prisma/
  schema.prisma                 Database schema
```
