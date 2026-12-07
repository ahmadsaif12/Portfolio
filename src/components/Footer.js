import React, { useEffect, useState } from "react";
import { Container, Row, Col } from "react-bootstrap";
import { Link } from "react-router-dom";
import {
  AiFillGithub,
  AiFillInstagram,
  AiFillMail,
} from "react-icons/ai";
import { FaLinkedinIn, FaWhatsapp, FaPhoneAlt, FaMapMarkerAlt, FaArrowUp } from "react-icons/fa";
import { SITE } from "../data/siteConfig";

const QUICK_LINKS = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/services", label: "Services" },
  { to: "/project", label: "Projects" },
  { to: "/contact", label: "Contact" },
  { to: "/resume", label: "Resume" },
];

function Footer() {
  const year = new Date().getFullYear();
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 600);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <footer className="site-footer">
        <Container>
          <Row>
            <Col md={4} className="footer-col">
              <h4 className="footer-brand">
                {SITE.firstName}
                <span className="purple">{SITE.lastName}</span>
                <span className="brand-dot">.</span>
              </h4>
              <p className="footer-about">
                Backend Developer (Node.js &amp; Django) building scalable APIs
                and modern web apps — with Docker, CI/CD and cloud deployment.
              </p>
              <ul className="footer-icons">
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
            </Col>

            <Col md={4} className="footer-col">
              <h4>Quick Links</h4>
              <ul className="footer-links">
                {QUICK_LINKS.map((l) => (
                  <li key={l.to}>
                    <Link to={l.to}>{l.label}</Link>
                  </li>
                ))}
              </ul>
            </Col>

            <Col md={4} className="footer-col">
              <h4>Contact Info</h4>
              <ul className="footer-contact">
                <li>
                  <FaPhoneAlt />{" "}
                  <a href={`tel:${SITE.phoneHref}`}>{SITE.phoneDisplay}</a>
                </li>
                <li>
                  <AiFillMail />{" "}
                  <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
                </li>
                <li>
                  <FaMapMarkerAlt /> {SITE.location}
                </li>
              </ul>
              <Link to="/contact" className="btn btn-primary btn-sm mt-2">
                Hire Me Now
              </Link>
            </Col>
          </Row>

          <div className="footer-bottom">
            <span>© {year} {SITE.name}. All Rights Reserved.</span>
            <span>Designed and Developed by {SITE.name}</span>
          </div>
        </Container>
      </footer>

      {showTop ? (
        <button
          type="button"
          className="back-to-top"
          aria-label="Back to top"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        >
          <FaArrowUp />
        </button>
      ) : null}
    </>
  );
}

export default Footer;
