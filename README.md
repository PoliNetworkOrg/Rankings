<div align="center">

<img src="public/logo3000.webp" alt="PoliNetwork Rankings logo" width="120" />

# PoliNetwork Rankings

**Browse Politecnico di Milano admission rankings (_graduatorie_) by school, year and phase, and look up your own position with your student ID.**

[![Website](https://img.shields.io/badge/live-rankings.polinetwork.org-0b7285?style=flat-square)](https://rankings.polinetwork.org)
[![Release](https://img.shields.io/github/v/release/PoliNetworkOrg/Rankings?style=flat-square)](https://github.com/PoliNetworkOrg/Rankings/releases/latest)
[![Test](https://img.shields.io/github/actions/workflow/status/PoliNetworkOrg/Rankings/test.yml?branch=main&label=test&style=flat-square)](https://github.com/PoliNetworkOrg/Rankings/actions/workflows/test.yml)
[![Issues](https://img.shields.io/github/issues/PoliNetworkOrg/Rankings?style=flat-square)](https://github.com/PoliNetworkOrg/Rankings/issues)

[Website](https://rankings.polinetwork.org) · [Preview (main)](https://PoliNetworkOrg.github.io/preview/PoliNetworkOrg/Rankings/branch/main) · [Report a bug](https://github.com/PoliNetworkOrg/Rankings/issues/new) · [PoliNetwork](https://polinetwork.org)

</div>

---

## What it does

- **Every ranking in one place**: Architettura, Design, Ingegneria and Urbanistica, grouped by year and phase.
- **Fast, filterable tables**: filter by course and location, sort, and paginate on the client.
- **Student ID search**: find the rankings you appear in. The ID is hashed (SHA-256) in the browser and matched against a hashed index, so the plain ID is never sent anywhere. The last search is remembered locally as a suggestion.
- **Light and dark mode**, usable on mobile.

## How the project fits together

Rankings is split across three repositories. This one is only the frontend: a static site that reads JSON straight from the data repository.

```mermaid
flowchart LR
    P[("polimi.it<br/>HTML rankings")]
    B["<b>rankings-backend-go</b><br/>scraper + parser"]
    D[("<b>rankings-data</b><br/>html/ + output/ JSON")]
    F["<b>Rankings</b> (this repo)<br/>React SPA"]
    U(("rankings.polinetwork.org"))

    P -- scrape --> B
    B -- "commit JSON<br/>(GitHub Action)" --> D
    D -- "raw.githubusercontent.com" --> F
    F --> U
```

| Repository | Role |
| --- | --- |
| [**Rankings**](https://github.com/PoliNetworkOrg/Rankings) | This web app (React + Vite), deployed to GitHub Pages. |
| [**rankings-backend-go**](https://github.com/PoliNetworkOrg/rankings-backend-go) | Go CLI: `scraper` downloads the ranking pages and course manifests from Polimi, `parser` turns them into JSON. |
| [**rankings-data**](https://github.com/PoliNetworkOrg/rankings-data) | Data store. A scheduled workflow (twice a day, June to September) downloads the latest backend release, runs it and commits the output under `data/`. |

The frontend fetches from `rankings-data` at runtime, so new rankings show up on the site as soon as the data is committed, without a new frontend release. The main files it reads are:

- `data/output/indexes/bySchoolYear.json`: what exists, by school and year
- `data/output/indexes/byStudentIdHash.json`: hashed student ID → rankings
- `data/output/rankings/…`: the rankings themselves

## Tech stack

| Area | Tools |
| --- | --- |
| Framework | [React 19](https://react.dev) with the [React Compiler](https://react.dev/learn/react-compiler), [TypeScript](https://www.typescriptlang.org) |
| Build | [Vite 7](https://vite.dev) |
| Routing | [TanStack Router](https://tanstack.com/router) (file-based, routes in `src/app`) |
| Data fetching | [TanStack Query](https://tanstack.com/query) |
| Tables | [TanStack Table](https://tanstack.com/table) |
| State | [Zustand](https://zustand.docs.pmnd.rs) |
| UI | [Tailwind CSS 4](https://tailwindcss.com), [shadcn/ui](https://ui.shadcn.com) on [Radix](https://www.radix-ui.com), [cmdk](https://cmdk.paco.me), [Sonner](https://sonner.emilkowal.ski), [react-icons](https://react-icons.github.io/react-icons) |
| Lint & format | [Biome](https://biomejs.dev) |
| CI/CD | GitHub Actions → GitHub Pages |

## Getting started

### Requirements

- [Node.js](https://nodejs.org) **≥ 24.5**
- [pnpm](https://pnpm.io) **10** (`corepack enable` picks up the version pinned in `package.json`)

### Run it locally

```sh
git clone https://github.com/PoliNetworkOrg/Rankings.git
cd Rankings
pnpm install
pnpm dev
```

The dev server opens in your browser and reads data from the `main` branch of `rankings-data`.

### Scripts

| Command | What it does |
| --- | --- |
| `pnpm dev` | Start the Vite dev server |
| `pnpm build` | Typecheck and build to `dist/` |
| `pnpm preview` | Serve the production build locally |
| `pnpm typecheck` | Run `tsc --noEmit` |
| `pnpm check` | Lint and check formatting with Biome |
| `pnpm check:fix` | Apply Biome fixes, including unsafe ones |

### Dev settings: choosing the data source

In development (`pnpm dev`) the app shows a **Dev Settings** panel where you can change where data comes from:

- **GitHub**: any branch or ref of `rankings-data` (defaults to `main`).
- **Local**: a local HTTP server (defaults to port `6767`). This is handy for testing backend changes before they are committed. Point a CORS-enabled static server at the `data/` folder of your `rankings-data` clone (or at the backend's `-d` output folder):

  ```sh
  pnpm dlx serve --cors -l 6767 ../rankings-data/data
  ```

## Project structure

```text
src/
├── app/            # file-based routes (TanStack Router)
│   ├── _home/      #   / → /$school → /$school/$year → /$school/$year/$id (ranking table)
│   ├── about.tsx
│   ├── privacy.tsx
│   └── source.tsx
├── components/     # layout, homepage widgets, DevSettings, shadcn/ui primitives
├── hooks/          # useQueries, useStudentId, …
├── stores/         # Zustand stores (dev settings)
├── contexts/       # dark mode, mobile detection
└── utils/          # data fetching, types, constants, helpers
```

`src/routeTree.gen.ts` is generated by the router plugin. Don't edit it by hand.

## CI/CD and releases

| Workflow | Trigger | What it does |
| --- | --- | --- |
| `test.yml` | push to `main`, every PR | typecheck, `biome ci`, build |
| `preview.yml` | push to `main`/`beta`, every PR | deploys a preview to [`PoliNetworkOrg/preview`](https://github.com/PoliNetworkOrg/preview); a bot comments the link on the PR |
| `gh-pages.yml` | GitHub release published | builds and deploys to **[rankings.polinetwork.org](https://rankings.polinetwork.org)** |

To ship to production, bump `version` in `package.json`, commit it as `release: vX.Y.Z`, and publish a GitHub release with that tag.

## Contributing

Issues and pull requests are welcome.

1. Fork the repo and branch off `main`.
2. Make your change and run `pnpm check` and `pnpm build`.
3. Open a PR. CI runs the checks and posts a preview link you can share.

Commit messages follow [Conventional Commits](https://www.conventionalcommits.org) (`feat:`, `fix:`, `deps:`, `ci:`, …).

## History

This is the third generation of the project:

- **v2** (current): new data pipeline built on `rankings-backend-go` and `rankings-data`.
- **v1**: React rewrite of [RankingsOld](https://github.com/PoliNetworkArchive/RankingsOld), with data from the C# [GraduatorieScriptCSharp](https://github.com/PoliNetworkArchive/GraduatorieScriptCSharp).
- Earlier versions used the Python [GraduatorieScript](https://github.com/PoliNetworkArchive/GraduatorieScript).

## Credits

Built by [PoliNetwork](https://polinetwork.org) volunteers: Lorenzo Corallo and Tommaso Morganti (development), Giovanni Malausa (design) and Matteo Zenti (content). See also the [About page](https://rankings.polinetwork.org/about).

> [!NOTE]
> PoliNetwork is a student association and is **not affiliated with Politecnico di Milano**. Official rankings are always the ones published by the university.
