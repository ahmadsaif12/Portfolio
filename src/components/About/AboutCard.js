import React from "react";
import Card from "react-bootstrap/Card";
import { ImPointRight } from "react-icons/im";

function AboutCard() {
  return (
    <Card className="quote-card-view">
      <Card.Body>
        <blockquote className="blockquote mb-0">
          <p style={{ textAlign: "left", lineHeight: "1.8" }}>
            <span className="purple">Backend Developer</span> based in{" "}
            <span className="purple">Nepal</span>, specializing in designing
            and developing high-performance REST APIs and distributed systems.
            <br />
            <br />
            Proficient in <span className="purple">Python</span>,{" "}
            <span className="purple">Django</span>, and{" "}
            <span className="purple">Node.js</span>, with hands-on experience
            in <span className="purple">Docker</span>,{" "}
            <span className="purple">Kubernetes</span>,{" "}
            <span className="purple">AWS</span>, and CI/CD workflows.
            <br />
            <br />
            Currently contributing at{" "}
            <span className="purple">Arcodify Agency</span> — building and
            delivering multiple backend projects in production.
            <br />
            <br />
            Reach me anytime at{" "}
            <a className="purple" href="tel:+9779811763721">
              +977 9811763721
            </a>{" "}
            or{" "}
            <a className="purple" href="mailto:ahmads87237@gmail">
              ahmads87237@gmail
            </a>
            .
          </p>

          <ul style={{ marginTop: "12px", marginBottom: "12px" }}>
            <li className="about-activity">
              <ImPointRight /> Building scalable backend systems
            </li>
            <li className="about-activity">
              <ImPointRight /> Open source &amp; freelance projects
            </li>
            <li className="about-activity">
              <ImPointRight /> Gaming
            </li>
            <li className="about-activity">
              <ImPointRight /> Traveling
            </li>
          </ul>

          <p
            style={{
              color: "rgb(155, 126, 172)",
              fontStyle: "italic",
              marginBottom: "5px",
            }}
          >
            "The best backend systems are the ones you never notice."
          </p>
          <footer className="blockquote-footer">Saif</footer>
        </blockquote>
      </Card.Body>
    </Card>
  );
}

export default AboutCard;
