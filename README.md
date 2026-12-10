# MovieFinder

**Live:** [movie-finder-vert.vercel.app](https://movie-finder-vert.vercel.app)

**Search any film instantly with debounced TMDB search, and see what other users search for most in a live "Trending" row powered by Appwrite.**

MovieFinder is a React 19 + Vite app styled with Tailwind CSS v4. It loads popular movies from The Movie Database (TMDB) on start, searches as you type, and records each successful search term in an Appwrite database so the five most-searched movies appear as a trending list.

---

## Features

- **Discover popular movies** on load (TMDB `discover/movie`, sorted by popularity).
- **Search as you type** with a 500 ms debounce (`react-use`) to avoid a request on every keystroke.
- **Movie cards** with poster (fallback image when missing), title, rating, original language and release year.
- **Search analytics with Appwrite** — each search term is stored with a counter; repeat searches increment it, and the top movie's ID and poster are saved with the term.
- **Trending section** — the five most-searched terms, ordered by count, with ranked posters.
- **Loading and error states** — spinner while fetching and toast notifications (`react-toastify`) on failures.

## Tech stack

| Layer | Technology |
|---|---|
| UI | React 19 |
| Build | Vite 6, `@vitejs/plugin-react` |
| Styling | Tailwind CSS v4 (`@tailwindcss/vite`) |
| Data | TMDB REST API (Bearer token) |
| Back end | Appwrite Cloud Databases (`appwrite` SDK) |
| Utilities | `react-use` (`useDebounce`), `react-toastify` |
| Tooling | ESLint 9 |

## How it works

```
User types ─► useDebounce (500 ms) ─► TMDB /search/movie ─► render MovieCard list
                                            │
                                            └─► first result ─► Appwrite: upsert { searchTerm, count, movie_id, poster_url }

App load ─► Appwrite: top 5 documents by count ─► Trending row
```

## Project structure

```
appwrite.js            Appwrite client, updateSearchCount(), getTrendingMovies()
src/
  App.jsx              Fetching, debounced search, trending and movie list
  components/
    Search.jsx         Search input
    MovieCard.jsx      Poster, title, rating, language, year
    Spinner.jsx        Loading indicator
  index.css            Tailwind v4 theme and component styles
public/                Hero image, logo, icons, fallback poster
```

## Getting started

### Prerequisites

- Node.js 18+ and npm
- A TMDB account with an API read access token
- An Appwrite Cloud project with a database and a collection that has the attributes `searchTerm` (string), `count` (integer), `movie_id` (integer) and `poster_url` (string), readable and writable by guests

### Install and run

```bash
git clone https://github.com/sulthanularief148/MovieFinder.git
cd MovieFinder
npm install
npm start
```

### Environment variables

Create `.env` in the project root:

```env
VITE_TMDB_API_KEY=<your-tmdb-read-access-token>
VITE_TMDB_BASE_URL=https://api.themoviedb.org/3
VITE_APPWRITE_PROJECT_ID=<your-appwrite-project-id>
VITE_APPWRITE_DATABASE_ID=<your-database-id>
VITE_APPWRITE_COLLECTION_ID=<your-collection-id>
```

| Variable | Where to get it |
|---|---|
| `VITE_TMDB_API_KEY` | TMDB → Settings → API (API Read Access Token) |
| `VITE_TMDB_BASE_URL` | TMDB API base URL |
| `VITE_APPWRITE_PROJECT_ID` | Appwrite console → project settings |
| `VITE_APPWRITE_DATABASE_ID` | Appwrite console → Databases |
| `VITE_APPWRITE_COLLECTION_ID` | Appwrite console → your collection |

Keep `.env` out of version control (add it to `.gitignore`). Any `VITE_` variable is bundled into the client, so use a TMDB token you are comfortable exposing in the browser, or proxy TMDB through a server.

## Available scripts

| Script | What it does |
|---|---|
| `npm start` | Start the Vite dev server |
| `npm run build` | Production build into `dist/` |
| `npm run preview` | Serve the production build locally |
| `npm run lint` | Run ESLint |

## Deployment

A static Vite build: run `npm run build` and host `dist/` on any static host (Vercel, Netlify and similar), setting the same `VITE_` variables in the host's environment settings.

---

Built by Sulthanul Arief — WebFarm Technovate (https://webfarmtech.com) · https://arief.pro
