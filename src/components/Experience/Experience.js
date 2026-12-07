import React from "react";
import { Container } from "react-bootstrap";
import SectionHeading from "../SectionHeading";
import { EXPERIENCE } from "../../data/siteConfig";

/** Compact experience list — one line per role, no heavy cards. */
function Experience() {
  return (
    <section className="experience-section experience-simple" id="experience">
      <Container>
        <SectionHeading
          align="left"
          title={
            <>
              My <span className="purple">Experience</span>
            </>
          }
        />
        <div className="experience-list">
          {EXPERIENCE.map((job) => (
            <div className="experience-row" key={job.company}>
              <div className="experience-row-main">
                <h4>{job.company}</h4>
                <p className="experience-row-role">{job.role}</p>
                <p className="experience-row-desc">{job.description}</p>
              </div>
              <span className="experience-row-period">{job.period}</span>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}

export default Experience;
