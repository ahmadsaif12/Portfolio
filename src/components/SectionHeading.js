import React from "react";

/**
 * Template-style section heading (like the reference portfolio):
 * small eyebrow, big title, short accent underline, optional intro text.
 */
function SectionHeading({ eyebrow, title, subtitle, align = "center" }) {
  return (
    <div className={`section-head section-head-${align}`}>
      {eyebrow ? <span className="section-eyebrow">{eyebrow}</span> : null}
      <h2>{title}</h2>
      <span className="section-accent" aria-hidden="true" />
      {subtitle ? <p className="section-subtitle">{subtitle}</p> : null}
    </div>
  );
}

export default SectionHeading;
