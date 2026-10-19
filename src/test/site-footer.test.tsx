import { QueryClient } from "@tanstack/react-query";
import { RouterContextProvider, createMemoryHistory, createRouter } from "@tanstack/react-router";
import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { routeTree } from "@/routeTree.gen";
import { DOCS, SiteFooter } from "@/components/realfi-shell";

function renderFooter() {
  const router = createRouter({
    routeTree,
    history: createMemoryHistory({ initialEntries: ["/"] }),
    context: { queryClient: new QueryClient() },
  });
  return render(
    <RouterContextProvider router={router}>
      <SiteFooter />
    </RouterContextProvider>,
  );
}

describe("Footer legal links", () => {
  it("offers a Risks link that opens the same documentation as the old risk section", () => {
    renderFooter();

    const risks = screen.getByRole("link", { name: "Risks" });
    expect(risks).toHaveAttribute("href", DOCS);
    expect(risks).toHaveAttribute("target", "_blank");
    expect(risks).toHaveAttribute("rel", expect.stringContaining("noopener"));
  });

  it("keeps Important information and Eligibility ahead of it in one row", () => {
    renderFooter();

    const row = screen.getByRole("link", { name: "Risks" }).parentElement;
    expect(Array.from(row?.children ?? []).map((child) => child.textContent?.trim())).toEqual([
      "Important information",
      "Eligibility and restricted regions",
      "Risks",
    ]);
  });
});
