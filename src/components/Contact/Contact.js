import React, { useState } from "react";
import { Container, Row, Col, Form, Button } from "react-bootstrap";
import {
  FaPhoneAlt,
  FaEnvelope,
  FaMapMarkerAlt,
  FaWhatsapp,
  FaCopy,
  FaCheck,
  FaPaperPlane,
} from "react-icons/fa";
import SectionHeading from "../SectionHeading";
import { SITE } from "../../data/siteConfig";

/**
 * "Contact Me" — template-style info cards (Call / Email / Location)
 * plus a message form. There is no backend, so submitting opens the
 * visitor's mail app with a pre-filled message to SITE.email
 * (and WhatsApp / phone links are one tap away).
 */
function Contact() {
  const [form, setForm] = useState({ name: "", email: "", subject: "Backend / API project", message: "" });
  const [copied, setCopied] = useState("");
  const [newsletterEmail, setNewsletterEmail] = useState("");

  const set = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }));

  const handleSubmit = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Portfolio contact: ${form.subject}`);
    const body = encodeURIComponent(
      `Hi Saif,\n\n${form.message}\n\n— ${form.name} (${form.email})`
    );
    window.location.href = `mailto:${SITE.email}?subject=${subject}&body=${body}`;
  };

  const handleSubscribe = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent("Subscribe — portfolio updates");
    const body = encodeURIComponent(
      `Please subscribe ${newsletterEmail || "me"} to updates about your latest projects and articles.`
    );
    window.location.href = `mailto:${SITE.email}?subject=${subject}&body=${body}`;
  };

  const copy = async (what, value) => {
    try {
      await navigator.clipboard.writeText(value);
    } catch {
      const ta = document.createElement("textarea");
      ta.value = value;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      document.body.removeChild(ta);
    }
    setCopied(what);
    setTimeout(() => setCopied(""), 2000);
  };

  return (
    <section className="contact-section" id="contact">
      <Container>
        <SectionHeading
          eyebrow="Get In Touch"
          title={
            <>
              Contact <span className="purple">Me</span>
            </>
          }
          subtitle={`Interested in collaborating, hiring me, or discussing a project? Reach out directly — I usually reply within a day.`}
        />

        <Row className="contact-cards">
          <Col md={4} className="mb-4">
            <div className="contact-card">
              <div className="contact-icon">
                <FaPhoneAlt />
              </div>
              <h4>Call Me</h4>
              <p>
                <a href={`tel:${SITE.phoneHref}`}>{SITE.phoneDisplay}</a>
              </p>
              <div className="contact-actions">
                <a className="btn btn-primary btn-sm" href={`tel:${SITE.phoneHref}`}>
                  Call Now
                </a>
                <a
                  className="btn btn-outline-purple btn-sm"
                  href={SITE.whatsapp}
                  target="_blank"
                  rel="noreferrer"
                >
                  <FaWhatsapp /> WhatsApp
                </a>
                <button
                  type="button"
                  className="btn btn-outline-purple btn-sm"
                  onClick={() => copy("phone", SITE.phoneHref)}
                >
                  {copied === "phone" ? <FaCheck /> : <FaCopy />}
                </button>
              </div>
            </div>
          </Col>

          <Col md={4} className="mb-4">
            <div className="contact-card">
              <div className="contact-icon">
                <FaEnvelope />
              </div>
              <h4>Email Us At</h4>
              <p>
                <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
              </p>
              <div className="contact-actions">
                <a className="btn btn-primary btn-sm" href={`mailto:${SITE.email}`}>
                  Email Now
                </a>
                <button
                  type="button"
                  className="btn btn-outline-purple btn-sm"
                  onClick={() => copy("email", SITE.email)}
                >
                  {copied === "email" ? <FaCheck /> : <FaCopy />}
                  {copied === "email" ? " Copied" : ""}
                </button>
              </div>
            </div>
          </Col>

          <Col md={4} className="mb-4">
            <div className="contact-card">
              <div className="contact-icon">
                <FaMapMarkerAlt />
              </div>
              <h4>Location</h4>
              <p>{SITE.location}</p>
              <div className="contact-actions">
                <span className="availability-pill">
                  <span className="availability-dot" />
                  {SITE.availability}
                </span>
              </div>
            </div>
          </Col>
        </Row>

        <Row className="justify-content-center">
          <Col lg={8}>
            <Form onSubmit={handleSubmit} className="contact-form glass">
              <h3 className="contact-form-title">
                Send a <span className="purple">Message</span>
              </h3>
              <Row>
                <Col md={6}>
                  <Form.Group className="mb-3" controlId="contact-name">
                    <Form.Label>Your Name</Form.Label>
                    <Form.Control
                      required
                      placeholder="Your name"
                      value={form.name}
                      onChange={set("name")}
                    />
                  </Form.Group>
                </Col>
                <Col md={6}>
                  <Form.Group className="mb-3" controlId="contact-email">
                    <Form.Label>Your Email</Form.Label>
                    <Form.Control
                      required
                      type="email"
                      placeholder="you@example.com"
                      value={form.email}
                      onChange={set("email")}
                    />
                  </Form.Group>
                </Col>
              </Row>
              <Form.Group className="mb-3" controlId="contact-subject">
                <Form.Label>Subject</Form.Label>
                <Form.Select value={form.subject} onChange={set("subject")}>
                  <option>Backend / API project</option>
                  <option>Full-stack (MERN) project</option>
                  <option>Cloud, Docker or CI/CD work</option>
                  <option>Freelance opportunity</option>
                  <option>Just saying hello</option>
                </Form.Select>
              </Form.Group>
              <Form.Group className="mb-3" controlId="contact-message">
                <Form.Label>Message</Form.Label>
                <Form.Control
                  required
                  as="textarea"
                  rows={5}
                  placeholder="Tell me about your project, timeline and goals…"
                  value={form.message}
                  onChange={set("message")}
                />
              </Form.Group>
              <div className="text-center">
                <Button type="submit" variant="primary" className="btn-send-message">
                  <FaPaperPlane /> &nbsp;Send Message
                </Button>
                <p className="contact-form-note">
                  Submitting opens your email app addressed to {SITE.email} — this
                  site doesn&apos;t store your message.
                </p>
              </div>
            </Form>
          </Col>
        </Row>

        <div className="newsletter-strip">
          <div>
            <h4>Get the latest update by email</h4>
            <p>Occasional updates on new projects and what I&apos;m building.</p>
          </div>
          <Form onSubmit={handleSubscribe} className="newsletter-form">
            <Form.Control
              type="email"
              required
              placeholder="Your email address"
              value={newsletterEmail}
              onChange={(e) => setNewsletterEmail(e.target.value)}
              aria-label="Email address for newsletter"
            />
            <Button type="submit" variant="primary">
              Subscribe
            </Button>
          </Form>
        </div>
      </Container>
    </section>
  );
}

export default Contact;
