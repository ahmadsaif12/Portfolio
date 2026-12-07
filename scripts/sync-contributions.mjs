#!/usr/bin/env node
/**
 * Sync GitHub contributions -> src/data/contributions.json
 *
 * Powers the "Days I Code" calendar on the About page. Runs at build/CI
 * time (never in the visitor's browser), so the calendar is always
 * correct and up to date:
 *
 *   - With PORTFOLIO_GITHUB_TOKEN / GH_TOKEN (CI secret): fetches via the
 *     GitHub GraphQL API as the repo owner, which includes PRIVATE
 *     contributions in the calendar.
 *   - Without a trusted token: falls back to the public contributions
 *     API (public contributions only).
 *   - A repo-scoped GITHUB_TOKEN won't let a committed GraphQL-synced
 *     file be downgraded to public-only counts (unless --force).
 *
 * The daily "Sync GitHub Projects" workflow runs this script and commits
 * the result, which triggers a fresh deploy. This script never fails the
 * build: on any error it keeps the existing contributions.json.
 */
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const OUTPUT = path.join(ROOT, "src/data/contributions.json");
const CONFIG_PATH = path.join(ROOT, "github-sync.config.json");

const args = new Set(process.argv.slice(2));
const dryRun = args.has("--dry-run");

const readJson = (p, fallback) => {
  try {
    return existsSync(p) ? JSON.parse(readFileSync(p, "utf8")) : fallback;
  } catch (e) {
    console.warn(`[sync-contributions] Could not parse ${path.relative(ROOT, p)}: ${e.message}`);
    return fallback;
  }
};

const config = { username: "ahmadsaif12", ...readJson(CONFIG_PATH, {}) };
const username = process.env.PORTFOLIO_GITHUB_USERNAME || process.env.GITHUB_USERNAME || config.username;

const token =
  process.env.PORTFOLIO_GITHUB_TOKEN || process.env.GH_TOKEN || process.env.GITHUB_TOKEN || "";
const tokenSource = process.env.PORTFOLIO_GITHUB_TOKEN
  ? "PORTFOLIO_GITHUB_TOKEN"
  : process.env.GH_TOKEN
    ? "GH_TOKEN"
    : process.env.GITHUB_TOKEN
      ? "GITHUB_TOKEN"
      : null;
const trustedToken = tokenSource === "PORTFOLIO_GITHUB_TOKEN" || tokenSource === "GH_TOKEN" ? token : "";

const existing = readJson(OUTPUT, null);

if (tokenSource === "GITHUB_TOKEN" && !args.has("--force") && existing?.source === "github-graphql") {
  console.log(
    "[sync-contributions] Committed data came from a trusted token (includes private contributions); " +
      "keeping it instead of downgrading with the repo-scoped GITHUB_TOKEN.",
  );
  process.exit(0);
}

async function fetchJson(url, options = {}, timeout = 15000) {
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), timeout);
  try {
    const res = await fetch(url, { ...options, signal: ctrl.signal });
    if (!res.ok) throw new Error(`${url} -> ${res.status}`);
    return await res.json();
  } finally {
    clearTimeout(timer);
  }
}

const LEVEL_MAP = {
  NONE: 0,
  FIRST_QUARTILE: 1,
  SECOND_QUARTILE: 2,
  THIRD_QUARTILE: 3,
  FOURTH_QUARTILE: 4,
};

async function fetchViaGraphQL() {
  const query = `
    query($login: String!) {
      user(login: $login) {
        contributionsCollection {
          contributionCalendar {
            totalContributions
            weeks {
              contributionDays {
                date
                contributionCount
                contributionLevel
              }
            }
          }
        }
      }
    }`;
  const json = await fetchJson("https://api.github.com/graphql", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${trustedToken}`,
      "Content-Type": "application/json",
      Accept: "application/vnd.github+json",
      "User-Agent": "portfolio-sync",
    },
    body: JSON.stringify({ query, variables: { login: username } }),
  });
  const calendar = json?.data?.user?.contributionsCollection?.contributionCalendar;
  if (!calendar) throw new Error(`GraphQL response missing calendar: ${JSON.stringify(json).slice(0, 200)}`);
  const days = calendar.weeks
    .flatMap((w) => w.contributionDays)
    .map((d) => ({
      date: d.date,
      count: d.contributionCount ?? 0,
      level: LEVEL_MAP[d.contributionLevel] ?? 0,
    }))
    .sort((a, b) => a.date.localeCompare(b.date));
  return { source: "github-graphql", totalContributions: calendar.totalContributions, days };
}

async function fetchViaPublicApi() {
  const json = await fetchJson(`https://github-contributions-api.jogruber.de/v4/${encodeURIComponent(username)}?y=last`);
  const days = (json.contributions || [])
    .map((d) => ({ date: d.date, count: d.count ?? 0, level: d.level ?? 0 }))
    .sort((a, b) => a.date.localeCompare(b.date));
  return { source: "public-api", totalContributions: json.total?.lastYear ?? days.reduce((s, d) => s + d.count, 0), days };
}

async function main() {
  console.log(`[sync-contributions] Fetching last-year contributions for ${username} (token: ${tokenSource || "none — public only"})`);
  let result;
  if (trustedToken) {
    try {
      result = await fetchViaGraphQL();
    } catch (e) {
      console.warn(`[sync-contributions] GraphQL failed (${e.message}) — falling back to the public API.`);
      result = await fetchViaPublicApi();
      result.source = "public-api-fallback";
    }
  } else {
    result = await fetchViaPublicApi();
  }

  if (!result.days.length || result.days.length < 100) {
    throw new Error(`Suspiciously few contribution days returned (${result.days.length}).`);
  }

  const payload = {
    generatedAt: new Date().toISOString(),
    source: result.source,
    username,
    totalContributions: result.totalContributions,
    days: result.days,
  };
  console.log(
    `[sync-contributions] ${payload.days.length} days, ${payload.totalContributions} contributions (source: ${payload.source})`,
  );
  if (dryRun) {
    console.log("[sync-contributions] --dry-run: not writing contributions.json.");
    return;
  }
  mkdirSync(path.dirname(OUTPUT), { recursive: true });
  writeFileSync(OUTPUT, `${JSON.stringify(payload, null, 2)}\n`, "utf8");
  console.log(`[sync-contributions] Wrote ${path.relative(ROOT, OUTPUT)}`);
}

main().catch((e) => {
  console.warn(`[sync-contributions] Sync failed (${e.message}). Keeping the existing contributions.json — the build will continue.`);
  if (!existing?.days?.length) {
    mkdirSync(path.dirname(OUTPUT), { recursive: true });
    writeFileSync(
      OUTPUT,
      `${JSON.stringify({ generatedAt: null, source: "empty-fallback", username, totalContributions: 0, days: [] }, null, 2)}\n`,
      "utf8",
    );
  }
  process.exit(0);
});
