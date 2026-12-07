import React from "react";
import ActivityCalendar from "react-activity-calendar";
import SectionHeading from "../SectionHeading";
import contributionsData from "../../data/contributions.json";
import { SITE } from "../../data/siteConfig";

/**
 * "Days I Code" — GitHub contribution calendar rendered from
 * src/data/contributions.json, which is refreshed by CI/CD
 * (scripts/sync-contributions.mjs, daily workflow). With
 * PORTFOLIO_GITHUB_TOKEN configured the data comes from the GitHub
 * GraphQL API and includes private contributions; otherwise it is
 * synced from the public contributions API at build time.
 */
const THEME = {
  level0: "rgba(192, 132, 252, 0.10)",
  level1: "#4c1d95",
  level2: "#7e22ce",
  level3: "#a855f7",
  level4: "#d8b4fe",
};

function Github() {
  const days = contributionsData.days || [];
  const total =
    contributionsData.totalContributions ??
    days.reduce((sum, d) => sum + (d.count || 0), 0);
  const updatedAt = contributionsData.generatedAt
    ? new Date(contributionsData.generatedAt).toLocaleDateString(undefined, {
        year: "numeric",
        month: "short",
        day: "numeric",
      })
    : null;

  return (
    <div className="github-activity">
      <SectionHeading
        eyebrow="GitHub"
        title={
          <>
            Days I <span className="purple">Code</span>
          </>
        }
        subtitle="My contributions on GitHub over the last year, synced automatically by CI/CD."
      />
      <div className="github-calendar-frame">
        {days.length ? (
          <>
            <div className="github-calendar-inner">
              <ActivityCalendar
                data={days}
                theme={THEME}
                blockSize={13}
                blockMargin={4}
                blockRadius={2}
                fontSize={13}
                showWeekdayLabels
                hideTotalCount
                style={{ color: "#a79dbe" }}
              />
            </div>
            <p className="github-calendar-meta">
              <strong>{total}</strong> contributions in the last year
              {updatedAt ? <> · Updated {updatedAt} via CI/CD</> : null}
              {contributionsData.source === "github-graphql" ? " · includes private work" : null}
            </p>
          </>
        ) : (
          <p className="github-snake-fallback">
            Contribution data is syncing — check back after the next CI/CD run,
            or view it on{" "}
            <a href={SITE.github} target="_blank" rel="noreferrer">
              GitHub
            </a>
            .
          </p>
        )}
      </div>
    </div>
  );
}

export default Github;
