import { fireEvent, render, screen, within, cleanup } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { SiteHeader } from "@/components/SiteHeader";
import { allTabs } from "@/lib/navigation";

vi.mock("@tanstack/react-router", () => ({ Link: ({ children, to }: { children: React.ReactNode; to?: string }) => <a href={to ?? "/"}>{children}</a> }));
afterEach(cleanup);

describe("Photo dropdown interactions", () => {
  for (const tab of allTabs) {
    it(`opens, selects or links the first category and closes ${tab.label}`, () => {
      render(<SiteHeader />);
      const trigger = screen.getAllByRole("button", { name: tab.label })[0];
      if (!trigger) throw new Error("Missing dropdown trigger");
      fireEvent.click(trigger);
      expect(trigger.getAttribute("aria-expanded")).toBe("true");
      const panel = screen.getAllByRole("region", { name: `${tab.label} categories` })[0];
      const firstGroup = tab.groups[0];
      const item = firstGroup?.items[0];
      if (!panel || !item) throw new Error("Missing dropdown categories");
      const category = within(panel).queryByRole("button", { name: item }) ?? within(panel).getByRole("link", { name: item });
      if (category.tagName === "A") {
        expect(category.getAttribute("href")).toBe("/culture-heritage/$collection");
      } else {
        fireEvent.click(category);
        expect(category.getAttribute("aria-pressed")).toBe("true");
      }
      fireEvent.click(within(panel).getByRole("button", { name: "Close dropdown" }));
      expect(trigger.getAttribute("aria-expanded")).toBe("false");
    });
  }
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