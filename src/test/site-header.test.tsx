import { QueryClient } from "@tanstack/react-query";
import { RouterContextProvider, createMemoryHistory, createRouter } from "@tanstack/react-router";
import { fireEvent, render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { routeTree } from "@/routeTree.gen";
import { SiteHeader } from "@/components/realfi-shell";

// jsdom does not implement these, and the menu primitives call them when opening.
Element.prototype.hasPointerCapture = () => false;
Element.prototype.releasePointerCapture = () => {};
Element.prototype.scrollIntoView = () => {};

function renderHeader() {
  const router = createRouter({
    routeTree,
    history: createMemoryHistory({ initialEntries: ["/"] }),
    context: { queryClient: new QueryClient() },
  });
  return render(
    <RouterContextProvider router={router}>
      <SiteHeader />
    </RouterContextProvider>,
  );
}

describe("Header navigation", () => {
  it("shows How it works, Ecosystem, News and Resources in that order", () => {
    renderHeader();

    const nav = screen.getByRole("navigation", { name: "Main navigation" });

    expect(Array.from(nav.children).map((child) => child.textContent?.trim())).toEqual([
      "How it works",
      "Ecosystem",
      "News",
      "Resources",
    ]);
    expect(within(nav).queryByRole("link", { name: "Read Docs" })).toBeNull();
    expect(within(nav).queryByRole("link", { name: "Get Support" })).toBeNull();
  });

  it("opens the Resources menu with FAQ, Docs and Support", () => {
    renderHeader();

    const nav = screen.getByRole("navigation", { name: "Main navigation" });
    const trigger = within(nav).getByRole("button", { name: "Resources" });
    expect(trigger).toHaveAttribute("aria-expanded", "false");

    fireEvent.keyDown(trigger, { key: "Enter" });

    const menu = screen.getByRole("menu");
    expect(within(menu).getAllByRole("menuitem").map((item) => item.textContent?.trim())).toEqual([
      "FAQ",
      "Docs",
      "Support",
    ]);
    expect(within(menu).getByRole("menuitem", { name: "FAQ" })).toHaveAttribute("href", "/faq");
    expect(within(menu).getByRole("menuitem", { name: "Docs" })).toHaveAttribute("href", "https://docs.realfi.co");
    expect(within(menu).getByRole("menuitem", { name: "Docs" })).toHaveAttribute("target", "_blank");
    expect(within(menu).getByRole("menuitem", { name: "Support" })).toHaveAttribute(
      "href",
      "https://discord.gg/realfi",
    );
  });

  it("expands Resources in the phone menu", () => {
    renderHeader();

    fireEvent.click(screen.getByRole("button", { name: "Open navigation" }));

    const mobile = screen.getByRole("navigation", { name: "Mobile navigation" });
    const trigger = within(mobile).getByRole("button", { name: "Resources" });
    expect(trigger).toHaveAttribute("aria-expanded", "false");

    fireEvent.click(trigger);

    expect(trigger).toHaveAttribute("aria-expanded", "true");
    expect(within(mobile).getByRole("link", { name: "FAQ" })).toHaveAttribute("href", "/faq");
    expect(within(mobile).getByRole("link", { name: /Docs/ })).toHaveAttribute("target", "_blank");
    expect(within(mobile).getByRole("link", { name: /Support/ })).toHaveAttribute("target", "_blank");
  });
});
