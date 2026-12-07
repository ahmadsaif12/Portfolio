import React from "react";
import { Container } from "react-bootstrap";
import { Link } from "react-router-dom";
import { BsGithub } from "react-icons/bs";
import SectionHeading from "../SectionHeading";
import ProjectsSection from "./ProjectsSection";
import { SITE } from "../../data/siteConfig";
import projectsData from "../../data/projects.json";

function Projects() {
  const projects = projectsData.projects || [];
  const publicCount = projects.filter((p) => !p.isPrivate).length;
  const privateCount = projects.length - publicCount;
  const syncedAt = projectsData.generatedAt
    ? new Date(projectsData.generatedAt).toLocaleDateString(undefined, {
        year: "numeric",
        month: "short",
        day: "numeric",
      })
    : null;

  return (
    <section className="project-section synced-projects-section" id="portfolio">
      <Container>
        <SectionHeading
          eyebrow="Portfolio"
          title={
            <>
              My <span className="purple">Works</span>
            </>
          }
          subtitle="Projects are synced automatically from GitHub by CI/CD — add a (public or private) repository and it appears here. Pin with the portfolio-featured topic, hide with portfolio-hide."
        />

        <div className="projects-sync-stats">
          <span>
            <strong>{projects.length}</strong> projects
          </span>
          <span>
            <strong>{publicCount}</strong> public
          </span>
          {privateCount ? (
            <span>
              <strong>{privateCount}</strong> private
            </span>
          ) : null}
          {syncedAt ? <span>Last synced {syncedAt}</span> : null}
        </div>

        <ProjectsSection />

        <div className="text-center mt-5">
          <a
            className="btn btn-outline-purple"
            href={SITE.github}
            target="_blank"
            rel="noreferrer"
          >
            <BsGithub /> &nbsp;View all repositories on GitHub
          </a>
          <Link to="/contact" className="btn btn-primary ms-2">
            Discuss a project
          </Link>
        </div>
      </Container>
    </section>
  );
}

export default Projects;
