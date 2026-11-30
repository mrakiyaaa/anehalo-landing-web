import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import Home from "@/app/page";
import { product } from "@/config/product";
import { faqs } from "@/content/faqs";
import { features } from "@/content/features";
import { shortcuts } from "@/content/shortcuts";
import { steps } from "@/content/steps";
import { numberWord } from "@/lib/numberWord";

describe("page content", () => {
  it("points every download link at the configured installer", () => {
    render(<Home />);
    const links = screen.getAllByRole("link", { name: /download/i });

    expect(links).toHaveLength(3);
    for (const link of links) expect(link).toHaveAttribute("href", product.downloadUrl);
    expect(product.downloadUrl).toMatch(/\/latest\/download\/Chalk-Setup\.exe$/);
  });

  it("links to no other installer", () => {
    const { container } = render(<Home />);
    const installers = [...container.querySelectorAll("a")].filter((link) => link.href.endsWith(".exe"));

    expect(new Set(installers.map((link) => link.href))).toEqual(new Set([product.downloadUrl]));
  });

  it("counts the shortcuts from the data", () => {
    render(<Home />);
    const section = screen.getByRole("region", { name: "Keyboard first" });

    expect(section).toHaveTextContent(`${numberWord(shortcuts.length)} shortcuts cover almost everything.`);
    expect(section.querySelectorAll("li")).toHaveLength(shortcuts.length);
    expect(numberWord(9)).toBe("Nine");
    expect(numberWord(40)).toBe("40");
  });

  it("shows every step, feature and question, with the first question open", () => {
    const { container } = render(<Home />);
    const headings = [...steps, ...features].map(({ title }) => title);

    for (const title of headings) {
      expect(screen.getByRole("heading", { level: 3, name: new RegExp(`${title}$`) })).toBeInTheDocument();
    }
    const details = [...container.querySelectorAll("details")];
    expect(details).toHaveLength(faqs.length);
    expect(details.map(({ open }) => open)).toEqual(faqs.map((_, index) => index === 0));
  });

  it("uses the old name only in the rename question", () => {
    const { container } = render(<Home />);
    const rename = screen.getByText(`Anehalo is now ${product.name}?`).closest("details");
    expect(rename).toHaveTextContent("Anehalo");
    rename?.remove();

    const labels = [...container.querySelectorAll("[alt], [title], [aria-label]")].map((element) =>
      ["alt", "title", "aria-label"].map((name) => element.getAttribute(name)).join(" "),
    );
    expect(container.textContent).not.toMatch(/anehalo/i);
    expect(labels.join(" ")).not.toMatch(/anehalo/i);
  });
});
