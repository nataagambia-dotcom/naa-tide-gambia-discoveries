import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { HomeDock } from "@/components/home/HomeDock";

vi.mock("@tanstack/react-router", () => ({
  Link: ({ children, to }: { children: React.ReactNode; to: string }) => <a href={to}>{children}</a>,
}));

afterEach(cleanup);

describe("Homepage quick tools", () => {
  it("reveals the tools only on request and opens one panel at a time", () => {
    render(<HomeDock />);
    const toggle = screen.getByRole("button", { name: "Open or close Quick Tools" });
    expect(screen.queryByRole("button", { name: "Gambia time" })).toBeNull();

    fireEvent.click(toggle);
    fireEvent.click(screen.getByRole("button", { name: "Gambia time" }));
    expect(screen.getByRole("dialog", { name: "Gambia time" })).toBeTruthy();
    expect(screen.queryByRole("button", { name: "Map of The Gambia" })).toBeNull();

    fireEvent.click(toggle);
    expect(screen.queryByRole("dialog", { name: "Gambia time" })).toBeNull();
    fireEvent.click(screen.getByRole("button", { name: "Map of The Gambia" }));
    expect(screen.getByRole("dialog", { name: "Map of The Gambia" })).toBeTruthy();
    expect(screen.queryByRole("dialog", { name: "Gambia time" })).toBeNull();

    fireEvent.click(toggle);
    fireEvent.click(screen.getByRole("button", { name: "What's near me" }));
    expect(screen.getAllByRole("dialog")).toHaveLength(1);
    expect(screen.getByRole("dialog", { name: "What's near me" })).toBeTruthy();
    expect(screen.queryByRole("dialog", { name: "Map of The Gambia" })).toBeNull();
  });

  it("closes the menu and active panel on Escape", () => {
    render(<HomeDock />);
    fireEvent.click(screen.getByRole("button", { name: "Open or close Quick Tools" }));
    fireEvent.click(screen.getByRole("button", { name: "Share NaTAA Gambia" }));
    expect(screen.getByRole("dialog", { name: "Share NaTAA Gambia" })).toBeTruthy();
    fireEvent.keyDown(window, { key: "Escape" });
    expect(screen.queryByRole("dialog")).toBeNull();
    expect(screen.queryByRole("button", { name: "Share NaTAA Gambia" })).toBeNull();
  });
});
