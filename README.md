# Beacon

Uptime monitoring and public status pages for indie hackers and small teams.

Add a monitor (a URL + check interval), Beacon pings it on a schedule, stores
the results, alerts you on failure, and publishes a clean public status page
per project.

## Stack

- [Next.js](https://nextjs.org) (App Router) + TypeScript
- Tailwind CSS
- Deployed on [Vercel](https://vercel.com)

## Development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Scripts

| Script              | Description                    |
| ------------------- | ------------------------------ |
| `npm run dev`       | Start the dev server           |
| `npm run build`     | Production build               |
| `npm run start`     | Serve the production build     |
| `npm run lint`      | Run ESLint                     |
| `npm run typecheck` | Type-check with `tsc --noEmit` |

## CI

GitHub Actions runs typecheck, lint, and build on every push and pull request
to `main` (see `.github/workflows/ci.yml`).
