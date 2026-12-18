import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { InstagramLink } from "@/components/instagram-link";

describe("Instagram handle", () => {
  it("links to the incored.in profile in a new tab", () => {
    render(<InstagramLink />);

    const link = screen.getByRole("link", { name: /follow @incored\.in/i });
    expect(link).toHaveAttribute("href", "https://www.instagram.com/incored.in/");
    expect(link).toHaveAttribute("target", "_blank");
    expect(link.getAttribute("rel")).toMatch(/noopener/);
  });
});
