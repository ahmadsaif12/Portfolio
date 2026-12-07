import React, { useState, useEffect } from "react";
import Navbar from "react-bootstrap/Navbar";
import Nav from "react-bootstrap/Nav";
import Container from "react-bootstrap/Container";
import { Link, useLocation } from "react-router-dom";
import { VscHome, VscPerson, VscFolder, VscFile, VscTools, VscMail } from "react-icons/vsc";
import { SITE } from "../data/siteConfig";

const LINKS = [
  { path: "/", label: "Home", icon: <VscHome /> },
  { path: "/about", label: "About", icon: <VscPerson /> },
  { path: "/services", label: "Service", icon: <VscTools /> },
  { path: "/project", label: "Projects", icon: <VscFolder /> },
  { path: "/contact", label: "Contact", icon: <VscMail /> },
  { path: "/resume", label: "Resume", icon: <VscFile /> },
];

function NavBar() {
  const [expand, updateExpanded] = useState(false);
  const [navColour, updateNavbar] = useState(false);
  const location = useLocation();

  useEffect(() => {
    function scrollHandler() {
      updateNavbar(window.scrollY >= 20);
    }
    window.addEventListener("scroll", scrollHandler);
    return () => window.removeEventListener("scroll", scrollHandler);
  }, []);

  useEffect(() => {
    updateExpanded(false);
  }, [location]);

  function isActive(path) {
    return location.pathname === path;
  }

  return (
    <Navbar
      expanded={expand}
      fixed="top"
      expand="lg"
      className={navColour ? "sticky" : "navbar"}
    >
      <Container>
        <Navbar.Brand as={Link} to="/" className="brand-name">
          {SITE.firstName}
          <span className="purple">{SITE.lastName}</span>
          <span className="brand-dot">.</span>
        </Navbar.Brand>
        <Navbar.Toggle
          aria-controls="responsive-navbar-nav"
          onClick={() => updateExpanded(expand ? false : "expanded")}
        >
          <span></span>
          <span></span>
          <span></span>
        </Navbar.Toggle>
        <Navbar.Collapse id="responsive-navbar-nav">
          <Nav className="ms-auto">
            {LINKS.map((link) => (
              <Nav.Item key={link.path}>
                <Nav.Link
                  as={Link}
                  to={link.path}
                  className={isActive(link.path) ? "nav-link-active" : ""}
                  onClick={() => updateExpanded(false)}
                >
                  {link.icon}
                  <span>{link.label}</span>
                </Nav.Link>
              </Nav.Item>
            ))}
            <Nav.Item className="d-flex align-items-center ms-lg-2 mt-2 mt-lg-0">
              <Link
                to="/contact"
                className="btn btn-hire"
                onClick={() => updateExpanded(false)}
              >
                Hire Me Now
              </Link>
            </Nav.Item>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

export default NavBar;
