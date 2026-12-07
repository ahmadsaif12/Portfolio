import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import { Link } from "react-router-dom";
import Tilt from "react-parallax-tilt";
import { AiOutlineDownload } from "react-icons/ai";
import myImg from "../../Assets/avatar.svg";
import SkillsBars from "../About/SkillsBars";
import { SITE } from "../../data/siteConfig";

/**
 * "About Me" preview — three-column template layout:
 * intro text + info + CV button | portrait | skill bars.
 */
function Home2() {
  return (
    <section className="home-about-section about-preview" id="about-preview">
      <Container>
        <Row className="align-items-start">
          <Col lg={4} className="about-preview-col">
            <div className="section-head section-head-left">
              <span className="section-eyebrow">About</span>
              <h2>
                About <span className="purple">Me</span>
              </h2>
              <span className="section-accent" aria-hidden="true" />
            </div>
            <p className="home-about-body">{SITE.about}</p>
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
              <Link to="/about" className="btn btn-outline-purple">
                More About Me
              </Link>
            </div>
          </Col>

          <Col lg={4} className="about-preview-col myAvtar">
            <Tilt tiltMaxAngleX={8} tiltMaxAngleY={8} scale={1.03}>
              <img src={myImg} className="img-fluid about-portrait" alt="Saif Ahmad" />
            </Tilt>
          </Col>

          <Col lg={4} className="about-preview-col">
            <SkillsBars limit={5} />
          </Col>
        </Row>
      </Container>
    </section>
  );
}
export default Home2;
