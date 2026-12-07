import React, { useEffect, useRef, useState } from "react";
import { SKILL_BARS } from "../../data/siteConfig";

/**
 * Animated skill bars (About > "My Skills", template style).
 * Bars fill when the section scrolls into view.
 */
function SkillsBars({ limit, heading = "My Skills." }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  const skills = limit ? SKILL_BARS.slice(0, limit) : SKILL_BARS;

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className="skills-bars">
      {heading ? <h3 className="skills-bars-title">{heading}</h3> : null}
      {skills.map((s) => (
        <div className="single-progress-bar" key={s.label}>
          <div className="progressbar-label">
            <h5>
              {s.label} <span className="f-right">{s.percent}%</span>
            </h5>
            <div
              className="progress skill-progress"
              role="progressbar"
              aria-valuenow={s.percent}
              aria-valuemin="0"
              aria-valuemax="100"
              aria-label={s.label}
            >
              <div
                className="progress-bar"
                style={{ width: visible ? `${s.percent}%` : "0%" }}
              />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

export default SkillsBars;
