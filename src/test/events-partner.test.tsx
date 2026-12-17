import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { EventsPartner } from "@/components/events-partner";

describe("Events partner", () => {
  it("presents Vybora as the events partner and links to its own site in a new tab", () => {
    render(<EventsPartner />);

    expect(screen.getByText("EVENTS PARTNER")).toBeInTheDocument();

    const link = screen.getByRole("link", { name: /visit vybora\.in/i });
    expect(link).toHaveAttribute("href", "https://vybora.in");
    expect(link).toHaveAttribute("target", "_blank");
    expect(link.getAttribute("rel")).toMatch(/noopener/);
  });
});
