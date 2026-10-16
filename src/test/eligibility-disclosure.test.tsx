import { render, screen, fireEvent } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { EligibilityNote, SiteFooter } from "@/components/realfi-shell";
import { eligibilityAnchorId } from "@/lib/site-content";

// The eligibility pointer under "Where to get started" must reach the footer
// disclosure, so a visitor is never sent to a link that leads nowhere.
describe("eligibility pointer", () => {
  it("links to the footer disclosure by id and opens it on activation", () => {
    render(<><EligibilityNote /><SiteFooter /></>);

    const link = screen.getByRole("link", { name: "eligibility and restricted regions" });
    expect(link).toHaveAttribute("href", `#${eligibilityAnchorId}`);
    expect(screen.getByRole("button", { name: "Eligibility and restricted regions" })).toHaveAttribute("id", eligibilityAnchorId);

    expect(screen.queryByText(/professional investors/i)).toBeNull();
    fireEvent.click(link);
    expect(screen.getByText(/professional investors/i)).toBeInTheDocument();
  });
});
