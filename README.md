# Saif Ahmad — Portfolio

Personal portfolio of **Saif Ahmad**, Backend Developer (Node.js / Django / MERN, Docker, Kubernetes, AWS, CI/CD), based in Nepal.

- 📞 Phone / WhatsApp: **+977 9811763721**
- ✉️ Email: **ahmads87237@gmail**
- 💻 GitHub: [ahmadsaif12](https://github.com/ahmadsaif12)

Built with React + React Bootstrap. The home page is a clean hero/landing
screen with a **View Projects** button; everything else lives on its own
page — `/about` (about + skill bars + experience), `/services`, `/project`
(project cards, shown only after clicking View Projects), `/contact`,
`/resume`.

Edit personal content (phone, email, socials, skills, experience) in
[`src/data/siteConfig.js`](src/data/siteConfig.js) — it feeds the hero, About,
contact section and footer.

## Run locally

```bash
npm install
npm start        # dev server
npm run build    # production build (also refreshes projects, see below)
```

## CI/CD — automatic project sync 🎉

**Add a repo on GitHub → it appears under Projects. No code changes needed.**

```
new/updated repo ─► GitHub API ─► scripts/sync-projects.mjs
                                     │ writes src/data/projects.json
        daily schedule / on demand ──┤ (commits it back to main)
                                     ▼
                              Projects page renders it
                              (search • filters • sort)
```

### How it works

| Piece | What it does |
| --- | --- |
| `scripts/sync-projects.mjs` | Fetches repos owned by `ahmadsaif12` + orgs in `github-sync.config.json` (default `Arcodify`), writes `src/data/projects.json`. Zero dependencies, Node ≥ 18. |
| `scripts/sync-contributions.mjs` | Fetches last-year contributions → `src/data/contributions.json` (powers "Days I Code"). With a token it uses the GraphQL API and **includes private contributions**; otherwise the public API. |
| `.github/workflows/sync-projects.yml` | Runs the sync **daily (06:00 UTC)**, on manual dispatch, and when the sync config changes. Commits `projects.json` back to `main` when it changed — that push triggers the deploy. |
| `.github/workflows/ci-cd.yml` | On push/PR to `main`: `npm ci` + build (validates everything), then deploys to Vercel if the `VERCEL_*` secrets are set (otherwise use the Vercel GitHub integration). |
| `npm run prebuild` | Runs the sync before every build with `--keep-if-no-token`: refreshes from GitHub when a token is configured at build time, otherwise keeps the committed list. A failed/blocked sync never breaks the build. |
| `src/data/project-overrides.json` | Optional per-repo display overrides (title, description, image, demo link, `featured`, `order`) keyed by `owner/repo`. Images for curated projects live in `public/projects/`. |

### Public vs private repos 🔐

- **Public repos sync with no setup at all.**
- **Private repos need a token.** The built-in `GITHUB_TOKEN` can only see
  *this* repository, so create a dedicated token and add it as a GitHub
  Actions secret named **`PORTFOLIO_GITHUB_TOKEN`**
  (repo → *Settings → Secrets and variables → Actions → New repository secret*):

  1. GitHub → *Settings (profile) → Developer settings → Personal access tokens*
  2. **Fine-grained token** (recommended): resource owner = your account,
     repository access = *All repositories*, permissions **Contents: Read-only**
     and **Metadata: Read-only**. If you want `Arcodify` org repos included,
     approve the token for that org too (orgs may require admin approval).
     A classic token with the `repo` scope also works.
  3. Add it as the `PORTFOLIO_GITHUB_TOKEN` Actions secret.

  Tokens are only used by the sync script **at build/CI time** — never put a
  token in a `REACT_APP_*` variable or commit one; that would publish it to
  every visitor. The script also won't let a public-only sync silently delete
  private projects it previously synced — they stay visible (with a 🔒 Private
  badge and no broken GitHub link) until a token sync refreshes them.

  For local syncing, copy [`.env.example`](.env.example) to `.env.local`
  (gitignored) and run `npm run sync:projects`.

### Customising how a repo appears

1. **GitHub topics** on any repo:
   - `portfolio-featured` — pin it to the top / show on the home page
   - `portfolio-hide` — exclude it from the portfolio
2. **`portfolio.json` in the repo root** (optional, overrides API data):
   ```json
   {
     "title": "My Project",
     "description": "One or two lines about it.",
     "image": "./screenshot.png",
     "demo": "https://my-live-demo.example.com",
     "featured": true
   }
   ```
3. **`src/data/project-overrides.json`** — same fields, kept in this repo
   (use it for repos you don't control, like org repos).
4. **`github-sync.config.json`** — username, orgs, include/exclude flags.

Forks are excluded by default (`includeForks`), as is this portfolio repo
itself (listed in `excludeRepos`).

### Manual sync

```bash
npm run sync:projects            # public repos (writes src/data/projects.json)
npm run sync:contributions       # last-year contributions (writes src/data/contributions.json)
npm run sync:projects -- --dry-run
PORTFOLIO_GITHUB_TOKEN=... npm run sync:projects   # include private repos
```

You can also trigger *Actions → Sync GitHub Projects → Run workflow* anytime.

### Deployment

Connect this repo to [Vercel](https://vercel.com) (recommended — every push
to `main` deploys), **or** set `VERCEL_TOKEN`, `VERCEL_ORG_ID` and
`VERCEL_PROJECT_ID` secrets and the CI/CD workflow deploys for you.
Optionally also set a `PORTFOLIO_GITHUB_TOKEN` env var in Vercel (build-time
only, not `REACT_APP_*`) so production builds refresh private repos directly.

## Contact form

There's no backend, so the form opens the visitor's mail app with a
pre-filled message to **ahmads87237@gmail** (this is stated under the form).
Phone (`tel:+9779811763721`) and WhatsApp buttons are one tap away.
