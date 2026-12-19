import { describe, expect, it } from "vitest";

import { withSecurityHeaders } from "@/lib/security-headers";

describe("withSecurityHeaders", () => {
  it("adds the browser protections and keeps the page as it was", async () => {
    const page = new Response("<h1>incored</h1>", {
      status: 200,
      headers: { "content-type": "text/html; charset=utf-8" },
    });
    const result = withSecurityHeaders(page);

    expect(result.status).toBe(200);
    expect(result.headers.get("content-type")).toBe("text/html; charset=utf-8");
    expect(await result.text()).toBe("<h1>incored</h1>");
    expect(result.headers.get("x-content-type-options")).toBe("nosniff");
    expect(result.headers.get("x-frame-options")).toBe("SAMEORIGIN");
    expect(result.headers.get("referrer-policy")).toBe("strict-origin-when-cross-origin");
    const csp = result.headers.get("content-security-policy") ?? "";
    expect(csp).toContain("frame-ancestors 'self'");
    expect(csp).toContain("https://fonts.googleapis.com");
    expect(csp).toContain("https://fonts.gstatic.com");
  });

  it("does not replace a header the page already set", () => {
    const page = new Response(null, { status: 302, headers: { "x-frame-options": "DENY" } });
    expect(withSecurityHeaders(page).headers.get("x-frame-options")).toBe("DENY");
  });
});
