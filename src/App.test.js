import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import Contact from "./components/Contact/Contact";
import ProjectsSection from "./components/Projects/ProjectsSection";
import { SITE } from "./data/siteConfig";

test("contact section shows phone and email", () => {
  render(
    <MemoryRouter>
      <Contact />
    </MemoryRouter>
  );
  expect(screen.getAllByText(/9811763721/).length).toBeGreaterThan(0);
  expect(screen.getAllByText(/ahmads87237@gmail/).length).toBeGreaterThan(0);
  expect(SITE.phoneHref).toBe("+9779811763721");
});

test("projects section renders synced projects", () => {
  render(<ProjectsSection />);
  // At least the curated featured projects are always present.
  expect(screen.getByText(/Blood Bank Management System/i)).toBeInTheDocument();
  expect(screen.getByText(/Edemy LMS/i)).toBeInTheDocument();
});
