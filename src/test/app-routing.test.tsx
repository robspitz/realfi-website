import { QueryClient } from "@tanstack/react-query";
import { createRouter, rootRouteId } from "@tanstack/react-router";
import { describe, expect, it } from "vitest";

import { routeTree } from "@/routeTree.gen";

// Match routes without running loaders or rendering: loaders may need a server or
// network the test run lacks, and jsdom never loads the stylesheets React waits on.
describe("App routing", () => {
  it("matches the partners page at /partners", () => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });
    expect(router.matchRoutes('/partners').at(-1)?.routeId).toBe('/partners');
  });
  it("matches a page for / instead of falling back to not found", () => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });

    const matches = router.matchRoutes("/");

    expect(matches.at(-1)?.routeId).not.toBe(rootRouteId);
  });

  it("matches the news page at /news", () => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });

    const matches = router.matchRoutes("/news");

    expect(matches.at(-1)?.routeId).toBe("/news");
  });

  it("matches the FAQ page at /faq", () => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });

    const matches = router.matchRoutes("/faq");

    expect(matches.at(-1)?.routeId).toBe("/faq");
  });

  it("matches the token pages at /usdrf and /susdrf", () => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });

    expect(router.matchRoutes("/usdrf").at(-1)?.routeId).toBe("/usdrf");
    expect(router.matchRoutes("/susdrf").at(-1)?.routeId).toBe("/susdrf");
  });
});
