# Cylinder HN

It's a website where you can visit and search all [Hacker News](https://news.ycombinator.com/) stories by these API:

```ts
[
    { label: "Hacker News API", url: "https://github.com/HackerNews/API" },
    { label: "Hacker News Search API", url: "https://hn.algolia.com/api" },
],
```

It is a pure client-side SPA built with [Vite](https://vite.dev/) and [TanStack Router](https://tanstack.com/router), with [TanStack Query](https://tanstack.com/query) fetching directly from the browser, Tailwind CSS and shadcn/ui for styling, and is fully responsive.

```bash
pnpm install
pnpm dev       # http://localhost:3000
pnpm build     # outputs static assets to dist/
pnpm preview   # serve the production build locally
```
