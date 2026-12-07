import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import { Link } from "react-router-dom";
import Tilt from "react-parallax-tilt";
import homeLogo from "../../Assets/home-main.svg";
import Type from "./Type";
import { SITE } from "../../data/siteConfig";
import projectsData from "../../data/projects.json";
import {
  AiFillGithub,
  AiFillInstagram,
  AiFillMail,
  AiOutlineDownload,
} from "react-icons/ai";
import { FaLinkedinIn, FaWhatsapp } from "react-icons/fa";
import { FiArrowRight } from "react-icons/fi";

/**
 * Home page = ONLY the hero (clean landing screen).
 * Everything else lives on its own page, reached from the navbar:
 *   /about    About + skills + experience
 *   /services Services
 *   /project  Projects (cards only shown after clicking View Projects)
 *   /contact  Contact
 *   /resume   Resume
 */
function Home() {
  const projects = projectsData.projects || [];
  const totalStars = projects.reduce((sum, p) => sum + (p.stars || 0), 0);
  const languageCount = new Set(projects.map((p) => p.language).filter(Boolean)).size;
  const stats = [
    { value: projects.length || "—", label: "Projects on GitHub" },
    { value: totalStars, label: "GitHub Stars" },
    { value: `${languageCount}+`, label: "Languages Used" },
    { value: "Nepal", label: "Based, Working Worldwide" },
  ];

  return (
    <section className="hero-section hero-home" id="home">
      <Container className="hero-content">
        <Row className="justify-content-center">
          <Col lg={10} className="hero-text-col">
            <p className="hero-eyebrow">👋🏻 Hello, I Am</p>
            <h1 className="hero-name">
              {SITE.firstName} <span className="main-name">{SITE.lastName}</span>
            </h1>
            <div className="hero-typewriter">
              <Type />
            </div>
            <p className="hero-tagline">{SITE.headline}.</p>

            <div className="hero-actions">
              <Link to="/contact" className="btn btn-hire">
                Hire Me Now
              </Link>
              <Link to="/project" className="btn btn-outline-purple">
                View Projects <FiArrowRight />
              </Link>
              <a
                className="btn btn-outline-purple"
                href={SITE.cv}
                target="_blank"
                rel="noreferrer"
              >
                <AiOutlineDownload /> Download CV
              </a>
            </div>

            <ul className="hero-social-links">
              <li>
                <a href={SITE.github} target="_blank" rel="noreferrer" aria-label="GitHub">
                  <AiFillGithub />
                </a>
              </li>
              <li>
                <a href={SITE.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn">
                  <FaLinkedinIn />
                </a>
              </li>
              <li>
                <a href={SITE.instagram} target="_blank" rel="noreferrer" aria-label="Instagram">
                  <AiFillInstagram />
                </a>
              </li>
              <li>
                <a href={SITE.whatsapp} target="_blank" rel="noreferrer" aria-label="WhatsApp">
                  <FaWhatsapp />
                </a>
              </li>
              <li>
                <a href={`mailto:${SITE.email}`} aria-label="Email">
                  <AiFillMail />
                </a>
              </li>
            </ul>

            <span className="availability-pill hero-availability">
              <span className="availability-dot" />
              {SITE.availability}
            </span>
          </Col>
        </Row>

        <Row className="justify-content-center hero-illustration-row">
          <Col md={7} lg={6}>
            <Tilt tiltMaxAngleX={6} tiltMaxAngleY={6} scale={1.02}>
              <img
                src={homeLogo}
                alt="Saif Ahmad — illustration"
                className="img-fluid hero-illustration"
              />
            </Tilt>
          </Col>
        </Row>

        <Row className="hero-stats">
          {stats.map((s) => (
            <Col xs={6} md={3} key={s.label}>
              <div className="hero-stat glass">
                <strong>{s.value}</strong>
                <span>{s.label}</span>
              </div>
            </Col>
          ))}
        </Row>
      </Container>

      <Link to="/about" className="hero-scroll-mouse" aria-label="Go to About page">
        <span className="mouse">
          <span className="mouse-wheel" />
        </span>
      </Link>
    </section>
  );
}

export default Home;
