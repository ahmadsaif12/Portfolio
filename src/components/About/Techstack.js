import React from "react";
import { Col, Row } from "react-bootstrap";
import { SiNextdotjs } from "react-icons/si";
import Go from "../../Assets/TechIcons/go.svg";
import Javascript from "../../Assets/TechIcons/Javascript.svg";
import Node from "../../Assets/TechIcons/Node.svg";
import ReactIcon from "../../Assets/TechIcons/React.svg";
import Python from "../../Assets/TechIcons/Python.svg";
import Typescript from "../../Assets/TechIcons/Typescript.svg";
import Git from "../../Assets/TechIcons/Git.svg";
import Redis from "../../Assets/TechIcons/Redis.svg";
import Docker from "../../Assets/TechIcons/Docker.svg";
import Mongo from "../../Assets/TechIcons/Mongo.svg";
import SQL from "../../Assets/TechIcons/SQL.svg";
import Kubernates from "../../Assets/TechIcons/Kubernates.svg";
import AWS from "../../Assets/TechIcons/AWS.svg";
import vscode from "../../Assets/TechIcons/vscode.svg";
import intelliJ from "../../Assets/TechIcons/intellij-idea.svg";

const SKILLS = [
  { img: Javascript, label: "JavaScript" },
  { img: Typescript, label: "TypeScript" },
  { img: Node, label: "Node.js" },
  { img: ReactIcon, label: "React" },
  { icon: <SiNextdotjs fontSize={"30px"} />, label: "Next.js" },
  { img: Python, label: "Python" },
  { img: Go, label: "Go" },
  { img: Mongo, label: "MongoDB" },
  { img: SQL, label: "PostgreSQL" },
  { img: Redis, label: "Redis" },
  { img: Docker, label: "Docker" },
  { img: Kubernates, label: "Kubernetes" },
  { img: AWS, label: "AWS" },
  { img: Git, label: "Git" },
  { img: vscode, label: "VS Code" },
  { img: intelliJ, label: "IntelliJ" },
];

/** Clean skills grid: icon on top, label below — one section only. */
function Techstack() {
  return (
    <Row className="skill-grid-simple">
      {SKILLS.map((s) => (
        <Col xs={4} sm={3} md={2} key={s.label} className="skill-grid-col">
          <div className="skill-grid-item">
            {s.img ? (
              <img src={s.img} alt={s.label} className="skill-grid-icon" />
            ) : (
              <span className="skill-grid-icon skill-grid-icon-font">{s.icon}</span>
            )}
            <span className="skill-grid-label">{s.label}</span>
          </div>
        </Col>
      ))}
    </Row>
  );
}

export default Techstack;
