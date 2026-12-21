import { describe, it, expect } from "vitest";
import { tableQrDataUrl, tableQrUrl } from "./table-qr-image";

describe("table QR", () => {
  it("builds the tenant subdomain URL", () => {
    expect(tableQrUrl("spicegarden", "abc")).toBe("https://spicegarden.foodfusion.in/t/abc");
  });
  it("generates a PNG data url", async () => {
    expect(await tableQrDataUrl("spicegarden", "abc")).toMatch(/^data:image\/png;base64,/);
  });
});
