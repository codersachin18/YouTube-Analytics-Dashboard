# Youtube Insights — YouTube Competitor Analytics Dashboard

A clean, modern SaaS-style dashboard to analyze any YouTube channel instantly. Paste a competitor's URL and get real data — top videos, growth trends, engagement metrics, audience breakdown, and more.

---

## Screenshots

**Desktop**

<table>
  <tr>
    <td><a href="public/screenshots/desktop1.png"><img src="public/screenshots/desktop1.png" width="200"/></a></td>
    <td><a href="public/screenshots/desktop2.png"><img src="public/screenshots/desktop2.png" width="200"/></a></td>
    <td><a href="public/screenshots/desktop3.png"><img src="public/screenshots/desktop3.png" width="200"/></a></td>
    <td><a href="public/screenshots/desktop4.png"><img src="public/screenshots/desktop4.png" width="200"/></a></td>
    <td><a href="public/screenshots/desktop5.png"><img src="public/screenshots/desktop5.png" width="200"/></a></td>
  </tr>
</table>

**Mobile**

<table>
  <tr>
    <td><a href="public/screenshots/mobile1.png"><img src="public/screenshots/mobile1.png" width="120"/></a></td>
    <td><a href="public/screenshots/mobile2.png"><img src="public/screenshots/mobile2.png" width="120"/></a></td>
    <td><a href="public/screenshots/mobile3.png"><img src="public/screenshots/mobile3.png" width="120"/></a></td>
    <td><a href="public/screenshots/mobile4.png"><img src="public/screenshots/mobile4.png" width="120"/></a></td>
  </tr>
</table>

---

## Built With

| Layer | Technology |
|---|---|
| Framework | Next.js 16 (App Router) |
| Language | TypeScript |
| Styling | Tailwind CSS v4 |
| Charts | Recharts |
| Icons | Lucide React |
| API Backend | Next.js API Routes (serverless) |
| Data Source | YouTube Data API v3 (official) |
| Deployment | Vercel |

---

## What It Does

- **Channel Analysis** — paste any YouTube channel URL or handle and fetch live data via the YouTube Data API v3
- **Dashboard Overview** — subscribers, total views, avg video duration, engagement rate
- **Top Videos** — ranked list with sort/filter options and per-video analytics popup
- **Analytics Charts** — 30-day views & impressions chart, multi-metric area chart with time range filters
- **Audience Insights** — top countries with flags, age distribution, gender split, device breakdown
- **All Videos** — searchable, filterable grid with load-more pagination
- **Quick Analytics** — instant competitor intelligence: key highlights, content patterns, weak points, top 3 videos
- **Export** — download video analytics reports as formatted text files
- **Dark Mode** — default dark theme with animated toggle
- **Mobile Responsive** — full bottom nav on mobile, desktop sidebar on larger screens

---

## How the API Key Is Kept Private

The YouTube Data API key is **never exposed to the browser**. It lives only on the server using a Next.js API Route:

```
app/api/channel/route.ts
```

When the user submits a channel URL, the frontend calls `/api/channel?url=...`. The API route runs server-side, injects the key, calls YouTube, and returns the data. The key is stored in `.env.local` locally and in Vercel's encrypted Environment Variables in production.

---

## Installation & Setup

### 1. Clone the repo

```bash
git clone https://github.com/codersachin18/YouTube-Analytics-Dashboard.git
cd YouTube-Analytics-Dashboard
npm install
```

### 2. Get a YouTube Data API v3 key

1. Go to [console.cloud.google.com](https://console.cloud.google.com)
2. Create a new project (or select an existing one)
3. Go to **APIs & Services → Library**
4. Search for **YouTube Data API v3** and enable it
5. Go to **APIs & Services → Credentials**
6. Click **Create Credentials → API Key**
7. Copy the key

### 3. Add the key locally

Create a `.env.local` file in the project root:

```bash
YOUTUBE_API_KEY=your_api_key_here
```

> `.env.local` is already in `.gitignore` — it will never be committed.

### 4. Run locally

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

---

## Deploy to Vercel

1. Push your code to GitHub
2. Go to [vercel.com](https://vercel.com) → New Project → Import your repo
3. Under **Environment Variables**, add:
   - Key: `YOUTUBE_API_KEY`
   - Value: your API key from step 2
4. Click **Deploy**

Vercel auto-detects Next.js. The API route becomes a serverless function — your key stays encrypted and server-side.

---

## Tech Stack

- **Next.js 16** (App Router)
- **TypeScript**
- **Tailwind CSS v4**
- **Recharts** — charts and data visualization
- **Lucide React** — icons
- **YouTube Data API v3** — channel and video data

---

## Notes

- Audience demographics (age, gender, device) are estimated — the YouTube Analytics API requires OAuth and channel ownership to access real demographic data
- Avg watch time and impression CTR are estimated from engagement signals since those metrics also require the Analytics API
- API quota: the YouTube Data API v3 has a daily quota of 10,000 units. Each channel analysis uses ~5 units
