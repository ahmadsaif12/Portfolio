import React, { useState } from "react";
import { BsGithub } from "react-icons/bs";
import { FiExternalLink, FiLock, FiStar, FiGitBranch, FiClock } from "react-icons/fi";

const LANGUAGE_COLORS = {
  JavaScript: "#f1e05a",
  TypeScript: "#3178c6",
  Python: "#3572A5",
  Go: "#00add8",
  Rust: "#dea584",
  Java: "#b07219",
  HTML: "#e34c26",
  CSS: "#563d7c",
  Shell: "#89e051",
  Dart: "#00B4AB",
  PHP: "#4F5D95",
  Ruby: "#701516",
  "C++": "#f34b7d",
  "C#": "#178600",
};

export function languageColor(language) {
  return LANGUAGE_COLORS[language] || "#c084fc";
}

export function timeAgo(dateString) {
  if (!dateString) return null;
  const seconds = Math.floor((Date.now() - new Date(dateString).getTime()) / 1000);
  if (Number.isNaN(seconds) || seconds < 0) return null;
  const intervals = [
    ["year", 31536000],
    ["month", 2592000],
    ["week", 604800],
    ["day", 86400],
    ["hour", 3600],
    ["minute", 60],
  ];
  for (const [name, size] of intervals) {
    const value = Math.floor(seconds / size);
    if (value >= 1) return `${value} ${name}${value === 1 ? "" : "s"} ago`;
  }
  return "just now";
}

function initials(title) {
  return (title || "?")
    .split(/[^a-zA-Z0-9]+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0].toUpperCase())
    .join("");
}

/**
 * Minimal project card (v3):
 *   preview image -> title -> 2-line description -> meta -> buttons
 *
 * Preview: GitHub's own social-preview image for public repos
 * (opengraph.githubassets.com), then the curated override image,
 * then a clean gradient cover. Private repos get a lock badge and
 * no (broken) GitHub link.
 */
function ProjectCards({ project }) {
  // 0 = og image, 1 = override image, 2 = cover.
  // Featured projects start from their curated image (always loads fast).
  const [stage, setStage] = useState(project?.featured && project?.image ? 1 : 0);
  if (!project) return null;
  const {
    title,
    fullName,
    description,
    url,
    demoUrl,
    language,
    stars = 0,
    forks = 0,
    updatedAt,
    pushedAt,
    isPrivate,
    isArchived,
    featured,
    image,
  } = project;

  const ogImage =
    !isPrivate && fullName
      ? `https://opengraph.githubassets.com/1/${fullName}`
      : null;
  const src = stage === 0 ? ogImage : stage === 1 ? image : null;
  const showImg = Boolean(src);
  const updated = timeAgo(pushedAt || updatedAt);

  return (
    <article className="project-card-view synced-project-card project-card-v3">
      <div className="project-card-media">
        {showImg ? (
          <img
            src={src}
            alt={`${title} preview`}
            loading="lazy"
            onError={() => setStage((s) => s + 1)}
          />
        ) : (
          <div
            className="project-card-cover"
            style={{ "--lang-color": languageColor(language) }}
            aria-hidden="true"
          >
            <span className="project-card-cover-badge">
              <span className="project-card-initials">{initials(title)}</span>
            </span>
            <span className="project-card-cover-name">{fullName || title}</span>
          </div>
        )}
        {isPrivate ? (
          <span className="project-badge project-badge-private project-badge-top">
            <FiLock /> Private
          </span>
        ) : featured ? (
          <span className="project-badge project-badge-featured project-badge-top">
            ★ Featured
          </span>
        ) : isArchived ? (
          <span className="project-badge project-badge-top">Archived</span>
        ) : null}
      </div>

      <div className="project-card-body">
        <h3 className="project-card-title">
          {!isPrivate && url ? (
            <a href={url} target="_blank" rel="noreferrer">
              {title}
            </a>
          ) : (
            title
          )}
        </h3>
        <p className="project-card-desc">{description}</p>

        <div className="project-card-footer">
          <div className="project-card-meta">
            {language ? (
              <span className="project-meta-item">
                <span
                  className="language-dot"
                  style={{ backgroundColor: languageColor(language) }}
                />
                {language}
              </span>
            ) : null}
            {stars > 0 ? (
              <span className="project-meta-item">
                <FiStar /> {stars}
              </span>
            ) : null}
            {forks > 0 ? (
              <span className="project-meta-item">
                <FiGitBranch /> {forks}
              </span>
            ) : null}
            {updated ? (
              <span className="project-meta-item project-meta-updated">
                <FiClock /> {updated}
              </span>
            ) : null}
          </div>

          <div className="project-card-actions">
            {isPrivate ? (
              <span className="project-private-note">
                <FiLock /> Private repository
              </span>
            ) : url ? (
              <a
                className="btn btn-primary btn-sm project-btn-github"
                href={url}
                target="_blank"
                rel="noreferrer"
              >
                <BsGithub /> GitHub
              </a>
            ) : null}
            {demoUrl ? (
              <a
                className="btn btn-outline-purple btn-sm project-btn-demo"
                href={demoUrl}
                target="_blank"
                rel="noreferrer"
              >
                <FiExternalLink /> Live Demo
              </a>
            ) : null}
          </div>
        </div>
      </div>
    </article>
  );
}

export default ProjectCards;
