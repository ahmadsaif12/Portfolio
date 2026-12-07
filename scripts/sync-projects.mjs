#!/usr/bin/env node
/**
 * Sync GitHub repositories -> src/data/projects.json
 *
 * Every repo owned by the configured user (and orgs) — public, and private
 * when a token is available — becomes a project card on the portfolio.
 *
 * Token handling (never expose a token as REACT_APP_* — that ships it to
 * every visitor; this script only runs at build/CI time):
 *   PORTFOLIO_GITHUB_TOKEN / GH_TOKEN  trusted token, full sync (CI secret)
 *   GITHUB_TOKEN                       used, but won't downgrade a committed
 *                                      list that already contains private
 *                                      repos unless --force is passed
 *   (none)                             public repos only. With
 *                                      --keep-if-no-token the existing
 *                                      projects.json is left untouched
 *                                      (used by `npm run build` / prebuild).
 *
 * Per-repo customisation (optional, in that repo's root): portfolio.json
 *   { "title", "description", "image", "demo", "featured" }
 * GitHub topics:  portfolio-hide  -> excluded,  portfolio-featured -> pinned
 * Local overrides: src/data/project-overrides.json (by "owner/repo")
 *
 * This script never fails the build: on network/API errors it keeps the
 * previously generated projects.json and exits 0.
 */
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const OUTPUT = path.join(ROOT, "src/data/projects.json");
const OVERRIDES_PATH = path.join(ROOT, "src/data/project-overrides.json");
const CONFIG_PATH = path.join(ROOT, "github-sync.config.json");

const args = new Set(process.argv.slice(2));
const dryRun = args.has("--dry-run");

const readJson = (p, fallback) => {
  try {
    return existsSync(p) ? JSON.parse(readFileSync(p, "utf8")) : fallback;
  } catch (e) {
    console.warn(`[sync-projects] Could not parse ${path.relative(ROOT, p)}: ${e.message}`);
    return fallback;
  }
};

const config = {
  username: "ahmadsaif12",
  orgs: [],
  includePrivate: true,
  includeForks: false,
  includeArchived: true,
  excludeRepos: [],
  maxRepos: 200,
  ...readJson(CONFIG_PATH, {}),
};
if (process.env.PORTFOLIO_GITHUB_USERNAME || process.env.GITHUB_USERNAME) {
  config.username = process.env.PORTFOLIO_GITHUB_USERNAME || process.env.GITHUB_USERNAME;
}

const token =
  process.env.PORTFOLIO_GITHUB_TOKEN || process.env.GH_TOKEN || process.env.GITHUB_TOKEN || "";
const tokenSource = process.env.PORTFOLIO_GITHUB_TOKEN
  ? "PORTFOLIO_GITHUB_TOKEN"
  : process.env.GH_TOKEN
    ? "GH_TOKEN"
    : process.env.GITHUB_TOKEN
      ? "GITHUB_TOKEN"
      : null;

const existing = readJson(OUTPUT, null);
const existingHasPrivate = Boolean(existing?.projects?.some((p) => p.isPrivate));

if (!token && args.has("--keep-if-no-token")) {
  console.log("[sync-projects] No token and --keep-if-no-token given — keeping committed projects.json.");
  process.exit(0);
}
if (tokenSource === "GITHUB_TOKEN" && !args.has("--force") && existingHasPrivate) {
  console.log(
    "[sync-projects] GITHUB_TOKEN is repo-scoped and the committed list contains private repos — " +
      "keeping it instead of downgrading to public-only. Use PORTFOLIO_GITHUB_TOKEN for a full sync.",
  );
  process.exit(0);
}

const overrides = readJson(OVERRIDES_PATH, {});
const overrideFor = (fullName) =>
  overrides[fullName] || overrides[fullName.toLowerCase()] || {};

async function ghFetch(url, { raw = false, timeout = 12000 } = {}) {
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), timeout);
  try {
    const res = await fetch(url, {
      signal: ctrl.signal,
      headers: {
        Accept: raw ? "application/vnd.github.raw+json" : "application/vnd.github+json",
        "X-GitHub-Api-Version": "2022-11-28",
        "User-Agent": "portfolio-sync",
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
      },
    });
    if (!res.ok) {
      const detail = await res.text().catch(() => "");
      throw new Error(`GET ${url} -> ${res.status} ${detail.slice(0, 200)}`);
    }
    return raw ? await res.text() : await res.json();
  } finally {
    clearTimeout(timer);
  }
}

async function listRepos(kind, owner) {
  const repos = [];
  for (let page = 1; page <= 10; page += 1) {
    const url =
      kind === "org"
        ? `https://api.github.com/orgs/${encodeURIComponent(owner)}/repos?type=owner&per_page=100&sort=pushed&direction=desc&page=${page}`
        : `https://api.github.com/users/${encodeURIComponent(owner)}/repos?type=owner&per_page=100&sort=pushed&direction=desc&page=${page}`;
    const batch = await ghFetch(url);
    if (!Array.isArray(batch) || batch.length === 0) break;
    repos.push(...batch);
    if (batch.length < 100 || repos.length >= config.maxRepos) break;
  }
  return repos;
}

/** Optional portfolio.json in the repo root; returns {} when absent. */
async function fetchRepoMeta(repo) {
  const branches = [...new Set([repo.default_branch, "main", "master"].filter(Boolean))];
  for (const branch of branches) {
    try {
      const text = await ghFetch(
        `https://api.github.com/repos/${repo.full_name}/contents/portfolio.json?ref=${encodeURIComponent(branch)}`,
        { raw: true, timeout: 8000 },
      );
      const parsed = JSON.parse(text);
      return parsed && typeof parsed === "object" ? parsed : {};
    } catch {
      /* try next branch / give up quietly */
    }
  }
  return {};
}

const prettify = (name) =>
  name
    .replace(/[-_]+/g, " ")
    .replace(/([a-z0-9])([A-Z])/g, "$1 $2")
    .replace(/\b\w/g, (c) => c.toUpperCase())
    .trim();

const isHttpUrl = (v) => typeof v === "string" && /^https?:\/\//i.test(v);

function resolveImage(image, repo) {
  if (!image || typeof image !== "string") return null;
  if (isHttpUrl(image) || image.startsWith("/")) return image;
  const clean = image.replace(/^\.\//, "");
  return `https://raw.githubusercontent.com/${repo.full_name}/${repo.default_branch || "main"}/${clean}`;
}

async function main() {
  console.log(
    `[sync-projects] Fetching repos for ${config.username}` +
      `${config.orgs?.length ? ` + orgs: ${config.orgs.join(", ")}` : ""} ` +
      `(token: ${tokenSource || "none — public only"})`,
  );

  const byFullName = new Map();
  const sources = [{ kind: "user", owner: config.username }, ...(config.orgs || []).map((o) => ({ kind: "org", owner: o }))];
  let errors = 0;
  for (const src of sources) {
    try {
      const repos = await listRepos(src.kind, src.owner);
      repos.forEach((r) => byFullName.set(r.full_name.toLowerCase(), r));
      console.log(`[sync-projects] ${src.kind} ${src.owner}: ${repos.length} repo(s)`);
    } catch (e) {
      errors += 1;
      console.warn(`[sync-projects] Failed to list ${src.kind} ${src.owner}: ${e.message}`);
    }
  }
  if (byFullName.size === 0) throw new Error("No repositories returned by the GitHub API.");

  const excluded = new Set((config.excludeRepos || []).map((s) => String(s).toLowerCase()));
  const candidates = [...byFullName.values()].filter((repo) => {
    const full = repo.full_name.toLowerCase();
    const topics = (repo.topics || []).map((t) => String(t).toLowerCase());
    const ov = overrideFor(repo.full_name);
    if (excluded.has(full) || excluded.has(repo.name.toLowerCase())) return false;
    // Skip the GitHub profile repo (owner/name identical, e.g. ahmadsaif12/ahmadsaif12)
    if (repo.owner?.type === "User" && repo.name.toLowerCase() === repo.owner.login.toLowerCase()) return false;
    if (topics.includes("portfolio-hide") || ov.hidden) return false;
    if (!config.includePrivate && repo.private) return false;
    if (repo.fork && !config.includeForks && !ov.include) return false;
    if (repo.archived && !config.includeArchived) return false;
    return true;
  });

  // Fetch optional portfolio.json files with small concurrency.
  const metas = new Map();
  for (let i = 0; i < candidates.length; i += 4) {
    const chunk = candidates.slice(i, i + 4);
    const results = await Promise.all(chunk.map((r) => fetchRepoMeta(r)));
    chunk.forEach((r, idx) => metas.set(r.full_name, results[idx]));
  }

  const projects = candidates.map((repo) => {
    const full = repo.full_name;
    const ov = overrideFor(full);
    const meta = metas.get(full) || {};
    const topics = repo.topics || [];
    const featured =
      Boolean(ov.featured ?? meta.featured) || topics.map((t) => t.toLowerCase()).includes("portfolio-featured");
    const demoUrl = ov.demo || meta.demo || (isHttpUrl(repo.homepage) ? repo.homepage : null);
    return {
      id: full.toLowerCase().replace(/[^a-z0-9]+/g, "-"),
      name: repo.name,
      fullName: full,
      title: ov.title || meta.title || prettify(repo.name),
      description:
        ov.description || meta.description || repo.description || "No description provided yet — open the repository to explore this project.",
      url: repo.html_url,
      demoUrl: demoUrl && isHttpUrl(demoUrl) ? demoUrl : null,
      language: repo.language || null,
      topics,
      stars: repo.stargazers_count ?? 0,
      forks: repo.forks_count ?? 0,
      watchers: repo.watchers_count ?? 0,
      createdAt: repo.created_at || null,
      pushedAt: repo.pushed_at || null,
      updatedAt: repo.updated_at || null,
      isPrivate: Boolean(repo.private),
      isFork: Boolean(repo.fork),
      isArchived: Boolean(repo.archived),
      featured,
      image: ov.image || resolveImage(meta.image, repo),
      owner: repo.owner?.login || config.username,
      order: typeof ov.order === "number" ? ov.order : 999,
      _pushed: repo.pushed_at || "",
    };
  });

  // Curated override repos that this token cannot see (typically private
  // repos when syncing without a token) would otherwise vanish from the
  // site. Keep their last committed entry so a public-only sync never
  // silently drops them; a token sync above replaces them with live data.
  const seen = new Set(projects.map((p) => p.fullName.toLowerCase()));
  for (const key of Object.keys(overrides)) {
    if (seen.has(key.toLowerCase())) continue;
    const ov = overrides[key] || {};
    const prev = existing?.projects?.find((p) => p.fullName?.toLowerCase() === key.toLowerCase());
    if (!prev) {
      // No committed entry yet — build one purely from the override.
      const [owner, name] = key.split("/");
      console.warn(`[sync-projects] Keeping curated entry ${key} from overrides — not visible to the current token (private repo?).`);
      projects.push({
        id: key.toLowerCase().replace(/[^a-z0-9]+/g, "-"),
        name,
        fullName: key,
        title: ov.title || prettify(name),
        description: ov.description || "Project details coming soon.",
        url: `https://github.com/${key}`,
        demoUrl: isHttpUrl(ov.demo) ? ov.demo : null,
        language: ov.language || null,
        topics: [],
        stars: 0,
        forks: 0,
        watchers: 0,
        createdAt: null,
        pushedAt: null,
        updatedAt: null,
        isPrivate: Boolean(ov.isPrivate),
        isFork: false,
        isArchived: false,
        featured: Boolean(ov.featured),
        image: ov.image || null,
        owner,
        order: typeof ov.order === "number" ? ov.order : 999,
        _pushed: "",
      });
      continue;
    }
    console.warn(`[sync-projects] Keeping curated entry ${prev.fullName} — not visible to the current token (private repo?). Add PORTFOLIO_GITHUB_TOKEN to sync it live.`);
    projects.push({ ...prev, order: typeof ov.order === "number" ? ov.order : 999, _pushed: prev.pushedAt || "" });
  }

  projects.sort((a, b) => {
    if (a.featured !== b.featured) return a.featured ? -1 : 1;
    if (a.order !== b.order) return a.order - b.order;
    if (b.stars !== a.stars) return b.stars - a.stars;
    return b._pushed.localeCompare(a._pushed);
  });
  projects.forEach((p) => delete p.order && delete p._pushed);

  const payload = {
    generatedAt: new Date().toISOString(),
    source: token ? "github-api" : "github-api-public",
    count: projects.length,
    projects,
  };

  const priv = projects.filter((p) => p.isPrivate).length;
  console.log(`[sync-projects] ${projects.length} project(s) (${priv} private, ${projects.length - priv} public)${errors ? ` — ${errors} source(s) failed` : ""}`);

  if (dryRun) {
    console.log("[sync-projects] --dry-run: not writing projects.json.");
    return;
  }
  mkdirSync(path.dirname(OUTPUT), { recursive: true });
  writeFileSync(OUTPUT, `${JSON.stringify(payload, null, 2)}\n`, "utf8");
  console.log(`[sync-projects] Wrote ${path.relative(ROOT, OUTPUT)}`);
}

main().catch((e) => {
  console.warn(`[sync-projects] Sync failed (${e.message}). Keeping the existing projects.json — the build will continue.`);
  if (!existing?.projects?.length) {
    mkdirSync(path.dirname(OUTPUT), { recursive: true });
    writeFileSync(OUTPUT, `${JSON.stringify({ generatedAt: null, source: "empty-fallback", count: 0, projects: [] }, null, 2)}\n`, "utf8");
  }
  process.exit(0);
});
