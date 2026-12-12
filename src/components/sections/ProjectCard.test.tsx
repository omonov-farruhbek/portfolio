// @vitest-environment jsdom
import { render, screen } from "@testing-library/react";
import { NextIntlClientProvider } from "next-intl";
import { describe, expect, test, vi } from "vitest";
import type { Project } from "@/content/types";
import en from "../../../messages/en.json";
import { ProjectCard } from "./ProjectCard";

vi.mock("next/image", () => ({
  // eslint-disable-next-line @next/next/no-img-element
  default: ({ src, alt }: { src: string; alt: string }) => <img src={src} alt={alt} />,
}));

const base: Project = {
  slug: "demo",
  title: "Demo App",
  description: { uz: "Namuna", ru: "Пример", en: "Sample description" },
  image: "/projects/demo.svg",
  stack: ["React", "TypeScript"],
  liveUrl: "https://example.com/demo",
  repoUrl: "https://github.com/example/demo",
  featured: false,
};

function renderCard(project: Project) {
  return render(
    <NextIntlClientProvider locale="en" messages={en}>
      <ProjectCard project={project} locale="en" />
    </NextIntlClientProvider>,
  );
}

describe("ProjectCard", () => {
  test("shows title, localized description and stack", () => {
    renderCard(base);
    expect(screen.getByRole("heading", { name: "Demo App" })).toBeInTheDocument();
    expect(screen.getByText("Sample description")).toBeInTheDocument();
    expect(screen.getByText("React")).toBeInTheDocument();
    expect(screen.getByText("TypeScript")).toBeInTheDocument();
  });

  test("links open safely in a new tab", () => {
    renderCard(base);
    const live = screen.getByRole("link", { name: /Live demo/ });
    const code = screen.getByRole("link", { name: /Code/ });
    expect(live).toHaveAttribute("href", "https://example.com/demo");
    expect(code).toHaveAttribute("href", "https://github.com/example/demo");
    for (const link of [live, code]) {
      expect(link).toHaveAttribute("target", "_blank");
      expect(link.getAttribute("rel")).toContain("noopener");
    }
  });

  test("hides the live link when there is no liveUrl", () => {
    renderCard({ ...base, liveUrl: undefined });
    expect(screen.queryByRole("link", { name: /Live demo/ })).toBeNull();
    expect(screen.getByRole("link", { name: /Code/ })).toBeInTheDocument();
  });

  test("hides the code link when there is no repoUrl", () => {
    renderCard({ ...base, repoUrl: undefined });
    expect(screen.queryByRole("link", { name: /Code/ })).toBeNull();
  });

  test("marks featured projects", () => {
    const { unmount } = renderCard({ ...base, featured: true });
    expect(screen.getByText("Featured")).toBeInTheDocument();
    unmount();
    renderCard(base);
    expect(screen.queryByText("Featured")).toBeNull();
  });

  test("image has the project title as alt text", () => {
    renderCard(base);
    expect(screen.getByRole("img")).toHaveAttribute("alt", "Demo App");
  });
});
