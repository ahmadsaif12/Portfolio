import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import { Link } from "react-router-dom";
import {
  FaServer,
  FaProjectDiagram,
  FaCloud,
  FaDatabase,
  FaReact,
  FaRocket,
} from "react-icons/fa";
import SectionHeading from "../SectionHeading";
import { SITE } from "../../data/siteConfig";

const SERVICES = [
  {
    icon: <FaServer />,
    title: "Backend Development",
    description:
      "Scalable, secure backend systems with Node.js, Express, Python and Django REST Framework — authentication, file uploads, payments and third-party integrations handled end to end.",
    tags: ["Node.js", "Django REST", "JWT Auth", "REST APIs"],
  },
  {
    icon: <FaProjectDiagram />,
    title: "API & System Design",
    description:
      "Clean, well-structured APIs and system architecture designed for performance and maintainability — database modelling, caching strategy and sensible error handling included.",
    tags: ["System Design", "API Design", "Redis Caching"],
  },
  {
    icon: <FaCloud />,
    title: "Cloud, Docker & CI/CD",
    description:
      "Containerised deployments with Docker and Kubernetes on AWS, plus CI/CD pipelines that build, test and ship automatically on every push — fewer manual deploys, fewer surprises.",
    tags: ["Docker", "Kubernetes", "AWS", "GitHub Actions"],
  },
  {
    icon: <FaDatabase />,
    title: "Database & Performance",
    description:
      "Data modelling and tuning across MongoDB, PostgreSQL and Redis — query optimisation, indexing and caching so applications stay fast as data grows.",
    tags: ["MongoDB", "PostgreSQL", "Redis"],
  },
  {
    icon: <FaReact />,
    title: "Frontend Development",
    description:
      "Modern, responsive user interfaces with React and Next.js — consuming backend APIs smoothly and turning complex workflows into clean, usable products.",
    tags: ["React", "Next.js", "Tailwind CSS", "Material UI"],
  },
  {
    icon: <FaRocket />,
    title: "Automation & optimisation",
    description:
      "Scripting and automation for repetitive work — deployment automation, data pipelines and background jobs that save hours and reduce human error.",
    tags: ["Automation", "Scripting", "Monitoring"],
  },
];

/** "My Services" — template-style centred heading + 3-column card grid. */
function Services() {
  return (
    <section className="services-section" id="services">
      <Container>
        <SectionHeading
          eyebrow="What I Do"
          title={
            <>
              My <span className="purple">Services</span>
            </>
          }
          subtitle="I help teams and clients design, build and deploy reliable web applications — from robust backends and databases to automated cloud delivery."
        />
        <Row>
          {SERVICES.map((s) => (
            <Col lg={4} md={6} className="mb-4" key={s.title}>
              <article className="single-service">
                <div className="service-icon">{s.icon}</div>
                <h4>{s.title}</h4>
                <p>{s.description}</p>
                <div className="tag-row justify-content-center">
                  {s.tags.map((t) => (
                    <span className="tag-chip" key={t}>
                      {t}
                    </span>
                  ))}
                </div>
              </article>
            </Col>
          ))}
        </Row>
        <div className="text-center mt-3">
          <p className="services-cta-text">
            Have a project in mind? Let&apos;s build it properly.
          </p>
          <Link to="/contact" className="btn btn-primary">
            Hire Me Now
          </Link>
          <a
            className="btn btn-outline-purple ms-2"
            href={`tel:${SITE.phoneHref}`}
          >
            Call {SITE.phoneDisplay}
          </a>
        </div>
      </Container>
    </section>
  );
}

export default Services;
