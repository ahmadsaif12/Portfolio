import React, { useEffect, useMemo, useState } from "react";
import { Row, Col, Form } from "react-bootstrap";
import { FiSearch } from "react-icons/fi";
import ProjectCard from "./ProjectCards";
import projectsData from "../../data/projects.json";

const ALL_PROJECTS = projectsData.projects || [];
const PAGE_SIZE = 9;

/**
 * Data-driven projects grid fed by src/data/projects.json
 * (auto-synced from GitHub by CI/CD — see scripts/sync-projects.mjs).
 * Rendered only on the /project page (reached via "View Projects"):
 * search + filters + sort, with "Show more" pagination.
 */
function ProjectsSection({ limit, featuredOnly = false }) {
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState("All");
  const [sort, setSort] = useState("updated");
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);

  // Reset pagination whenever the result set changes.
  useEffect(() => {
    setVisibleCount(PAGE_SIZE);
  }, [query, filter, sort]);

  const base = useMemo(
    () => (featuredOnly ? ALL_PROJECTS.filter((p) => p.featured) : ALL_PROJECTS),
    [featuredOnly]
  );

  const filters = useMemo(() => {
    const languages = new Map();
    base.forEach((p) => {
      if (p.language) languages.set(p.language, (languages.get(p.language) || 0) + 1);
    });
    const topLanguages = [...languages.entries()]
      .sort((a, b) => b[1] - a[1])
      .slice(0, 5)
      .map(([lang]) => lang);
    return ["All", "Featured", ...topLanguages, "Private"].filter((f, i, arr) => {
      if (f === "Featured") return base.some((p) => p.featured);
      if (f === "Private") return base.some((p) => p.isPrivate);
      return arr.indexOf(f) === i;
    });
  }, [base]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    let list = base.filter((p) => {
      if (filter === "Featured" && !p.featured) return false;
      if (filter === "Private" && !p.isPrivate) return false;
      if (filter !== "All" && filter !== "Featured" && filter !== "Private" && p.language !== filter)
        return false;
      if (!q) return true;
      const haystack = [p.title, p.name, p.description, p.language, ...(p.topics || [])]
        .filter(Boolean)
        .join(" ")
        .toLowerCase();
      return haystack.includes(q);
    });
    list = [...list].sort((a, b) => {
      // Default view: featured projects first, then most recently updated.
      if (sort === "updated" && a.featured !== b.featured) return a.featured ? -1 : 1;
      if (sort === "stars") return (b.stars || 0) - (a.stars || 0);
      if (sort === "name") return a.title.localeCompare(b.title);
      if (sort === "created")
        return String(b.createdAt || "").localeCompare(String(a.createdAt || ""));
      return String(b.pushedAt || b.updatedAt || "").localeCompare(
        String(a.pushedAt || a.updatedAt || "")
      );
    });
    return list;
  }, [base, filter, query, sort]);

  const visible = limit ? filtered.slice(0, limit) : filtered.slice(0, visibleCount);
  const hasMore = !limit && visibleCount < filtered.length;

  const showControls = !limit;

  return (
    <div>
      {showControls ? (
        <div className="projects-toolbar">
          <div className="portfolio-category">
            <ul className="projects-filter-tabs">
              {filters.map((f) => (
                <li key={f} className={filter === f ? "active" : ""}>
                  <button type="button" onClick={() => setFilter(f)}>
                    {f}
                  </button>
                </li>
              ))}
            </ul>
          </div>
          <div className="projects-search-sort">
            <div className="projects-search">
              <FiSearch aria-hidden="true" />
              <Form.Control
                type="search"
                placeholder="Search projects, topics, languages…"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                aria-label="Search projects"
              />
            </div>
            <Form.Select
              value={sort}
              onChange={(e) => setSort(e.target.value)}
              aria-label="Sort projects"
              className="projects-sort"
            >
              <option value="updated">Recently updated</option>
              <option value="stars">Most stars</option>
              <option value="created">Newest created</option>
              <option value="name">Name (A–Z)</option>
            </Form.Select>
          </div>
        </div>
      ) : null}

      <p className="projects-count">
        Showing {visible.length} of {filtered.length} project{filtered.length === 1 ? "" : "s"}
      </p>

      {visible.length ? (
        <>
          <Row className="g-4">
            {visible.map((project) => (
              <Col xs={12} sm={6} lg={4} key={project.id || project.fullName} className="d-flex">
                <ProjectCard project={project} />
              </Col>
            ))}
          </Row>
          {hasMore ? (
            <div className="projects-load-more">
              <button
                type="button"
                className="btn btn-outline-purple btn-lg"
                onClick={() => setVisibleCount((c) => c + PAGE_SIZE)}
              >
                Show More Projects ({filtered.length - visible.length} remaining)
              </button>
            </div>
          ) : null}
        </>
      ) : (
        <div className="projects-empty glass">
          <h4>No projects match your search</h4>
          <p>Try a different keyword or filter.</p>
          <button
            type="button"
            className="btn btn-primary"
            onClick={() => {
              setQuery("");
              setFilter("All");
            }}
          >
            Reset filters
          </button>
        </div>
      )}
    </div>
  );
}

export default ProjectsSection;
