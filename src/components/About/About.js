import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import { Link } from "react-router-dom";
import { AiOutlineDownload } from "react-icons/ai";
import Github from "./Github";
import Techstack from "./Techstack";
import laptopImg from "../../Assets/about.png";
import Experience from "../Experience/Experience";
import SectionHeading from "../SectionHeading";
import { SITE } from "../../data/siteConfig";

/**
 * About page — kept intentionally simple:
 *   intro text + photo -> skills grid -> experience -> GitHub calendar
 */
function About() {
  return (
    <>
      <section className="about-section about-page-simple">
        <Container>
          <SectionHeading
            eyebrow="About"
            title={
              <>
                About <span className="purple">Me</span>
              </>
            }
          />

          <Row className="about-simple-row">
            <Col lg={6} className="about-page-col">
              <p className="about-page-text">
                I&apos;m a <b className="purple">Backend Developer</b> from Nepal
                who builds fast, reliable REST APIs and web applications with{" "}
                <b className="purple">Node.js</b> and{" "}
                <b className="purple">Django</b>. I work with Docker,
                Kubernetes and CI/CD pipelines to ship and deploy cleanly, and
                I&apos;m currently building production backends at{" "}
                <b className="purple">Arcodify Agency</b>.
              </p>
              <ul className="about-info-list">
                {SITE.info.map((item) => (
                  <li key={item.label}>
                    <strong>{item.label}:</strong>{" "}
                    {item.href ? (
                      <a href={item.href}>{item.value}</a>
                    ) : (
                      <span>{item.value}</span>
                    )}
                  </li>
                ))}
              </ul>
              <div className="about-preview-actions">
                <a
                  className="btn btn-primary"
                  href={SITE.cv}
                  target="_blank"
                  rel="noreferrer"
                >
                  <AiOutlineDownload /> &nbsp;Download CV
                </a>
                <Link to="/contact" className="btn btn-outline-purple">
                  Contact Me
                </Link>
              </div>
            </Col>

            <Col lg={6} className="about-page-col">
              <div className="about-portrait about-page-photo-frame">
                <img
                  src={laptopImg}
                  alt="Saif Ahmad at work"
                  className="img-fluid about-page-photo"
                />
              </div>
            </Col>
          </Row>

          <SectionHeading
            title={
              <>
                My <span className="purple">Skills</span>
              </>
            }
          />
          <Techstack />

          <Github />
        </Container>
      </section>

      <Experience />

      <section className="about-simple-cta">
        <Container className="text-center">
          <p className="about-simple-cta-text">
            Have a project in mind?{" "}
            <Link to="/contact" className="purple">
              Let&apos;s talk →
            </Link>
          </p>
        </Container>
      </section>
    </>
  );
}

export default About;
