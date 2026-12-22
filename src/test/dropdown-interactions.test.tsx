import { fireEvent, render, screen, within, cleanup } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { SiteHeader } from "@/components/SiteHeader";
import { allTabs } from "@/lib/navigation";

vi.mock("@tanstack/react-router", () => ({ Link: ({ children, to, params, onClick, "aria-label": label }: { children: React.ReactNode; to?: string; params?: Record<string, string>; onClick?: React.MouseEventHandler<HTMLAnchorElement>; "aria-label"?: string }) => {
  let href = to ?? "/";
  for (const [key, value] of Object.entries(params ?? {})) href = href.replace(`$${key}`, value);
  return <a href={href} onClick={onClick} aria-label={label}>{children}</a>;
}, useRouterState: () => "/", useRouter: () => ({ navigate: () => Promise.resolve(), history: { back: () => undefined } }) }));
afterEach(cleanup);

describe("Photo dropdown interactions", () => {
  // Culture & Heritage opens its own page first (owner rule), so it has no dropdown to exercise.
  for (const tab of allTabs.filter(item => item.slug !== "culture-heritage")) {
    it(`opens, selects or links the first category and closes ${tab.label}`, () => {
      render(<SiteHeader />);
      const trigger = screen.getAllByRole("button", { name: tab.label })[0];
      if (!trigger) throw new Error("Missing dropdown trigger");
      fireEvent.click(trigger);
      expect(trigger.getAttribute("aria-expanded")).toBe("true");
      const panel = screen.getAllByRole("region", { name: `${tab.label} categories` })[0];
      const first = tab.slug === "beyond" ? "Hidden Gems" : tab.slug === "visit" ? "Beginner’s guide" : tab.slug === "culture-heritage" ? "Peoples & Languages" : tab.groups[0]?.title;
      if (!panel || !first) throw new Error("Missing dropdown cards");
      const destinations: Record<string, string> = { explore: "/tourism-sites", "culture-heritage": "/culture-heritage/peoples", "things-to-do": "/things-to-do/beach-and-coast", experience: "/experience/cultural-immersive", beyond: "/beyond/hidden-gems", stories: "/stories/historians-chair", visit: "/visit" };
      expect(within(panel).getByRole("link", { name: `Open ${first}` }).getAttribute("href")).toBe(destinations[tab.slug]);
      expect(within(panel).queryAllByRole("list")).toHaveLength(0);
      fireEvent.click(within(panel).getByRole("button", { name: "Close dropdown" }));
      expect(trigger.getAttribute("aria-expanded")).toBe("false");
    });
  }
  it("opens the Culture & Heritage page instead of a dropdown", () => {
    render(<SiteHeader />);
    const trigger = screen.getAllByRole("button", { name: "Culture & Heritage" })[0] ?? (() => { throw new Error("Missing trigger"); })();
    fireEvent.click(trigger);
    expect(trigger.getAttribute("aria-expanded")).toBe("false");
    expect(screen.queryByRole("region", { name: "Culture & Heritage categories" })).toBeNull();
  });
  it("opens the dedicated Nature & Wildlife discovery page from Things to Do", () => {
    render(<SiteHeader />);
    fireEvent.click(screen.getAllByRole("button", { name: "Things to Do" })[0] ?? (() => { throw new Error("Missing trigger"); })());
    const panel = screen.getByRole("region", { name: "Things to Do categories" });
    expect(within(panel).getByRole("link", { name: "Open Nature & Wildlife" }).getAttribute("href")).toBe("/things-to-do/nature-wildlife");
  });
  it("opens the dedicated Soft Adventure discovery page from Things to Do", () => {
    render(<SiteHeader />);
    fireEvent.click(screen.getAllByRole("button", { name: "Things to Do" })[0] ?? (() => { throw new Error("Missing trigger"); })());
    const panel = screen.getByRole("region", { name: "Things to Do categories" });
    expect(within(panel).getByRole("link", { name: "Open Adventure" }).getAttribute("href")).toBe("/things-to-do/soft-adventure");
  });
  it("opens the three new dedicated Things to Do designs", () => {
    render(<SiteHeader />);
    fireEvent.click(screen.getAllByRole("button", { name: "Things to Do" })[0] ?? (() => { throw new Error("Missing trigger"); })());
    const panel = screen.getByRole("region", { name: "Things to Do categories" });
    for (const [name, href] of [["Wellness & Spa", "/things-to-do/relaxation"], ["Dine", "/things-to-do/dine"], ["Sports", "/things-to-do/sports"], ["Family Activities", "/things-to-do/family"], ["Sustainable Travel", "/things-to-do/sustainable-travel"], ["MICE", "/things-to-do/mice"], ["Cruise Visitors", "/things-to-do/cruise-visitors"]]) {
      expect(within(panel).getByRole("link", { name: `Open ${name}` }).getAttribute("href")).toBe(href);
    }
  });
  it("gives each Experience The Gambia card its own explicit destination", () => {
    render(<SiteHeader />);
    fireEvent.click(screen.getAllByRole("button", { name: "Experience The Gambia" })[0] ?? (() => { throw new Error("Missing trigger"); })());
    const panel = screen.getByRole("region", { name: "Experience The Gambia categories" });
    for (const [name, href] of [["Cultural Immersive Experiences", "/experience/cultural-immersive"], ["Regenerative Experiences", "/experience/regenerative"], ["The Smiling Coast Experience", "/experience/smiling-coast"]]) {
      expect(within(panel).getByRole("link", { name: `Open ${name}` }).getAttribute("href")).toBe(href);
    }
  });
  it("gives each Beyond photo its own isolated journey destination", () => {
    render(<SiteHeader />);
    fireEvent.click(screen.getAllByRole("button", { name: "Gambia Beyond" })[0] ?? (() => { throw new Error("Missing trigger"); })());
    const panel = screen.getByRole("region", { name: "Gambia Beyond categories" });
    for (const [name, slug] of [["Hidden Gems", "hidden-gems"], ["Gambia Uncharted", "gambia-uncharted"], ["Dark Tourism", "dark-tourism"], ["Green Season Tourism", "green-season"], ["Nearby Escapes", "nearby-escapes"]]) {
      expect(within(panel).getByRole("link", { name: `Open ${name}` }).getAttribute("href")).toBe(`/beyond/${slug}`);
    }
  });
  it("switches sections and closes on Escape or an outside click", () => {
    render(<SiteHeader />);
    const explore = screen.getAllByRole("button", { name: "Explore The Gambia" })[0];
    const beyond = screen.getAllByRole("button", { name: "Gambia Beyond" })[0];
    if (!explore || !beyond) throw new Error("Missing section triggers");
    fireEvent.click(explore);
    fireEvent.click(beyond);
    expect(explore.getAttribute("aria-expanded")).toBe("false");
    expect(beyond.getAttribute("aria-expanded")).toBe("true");
    fireEvent.keyDown(document, { key: "Escape" });
    expect(beyond.getAttribute("aria-expanded")).toBe("false");
    fireEvent.click(explore);
    fireEvent.pointerDown(document.body);
    expect(explore.getAttribute("aria-expanded")).toBe("false");
  });
});