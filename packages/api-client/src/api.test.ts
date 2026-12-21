import { describe, it, expect, vi, afterEach } from "vitest";
import { api } from "./api";
import { ApiError } from "./errors";

afterEach(() => vi.restoreAllMocks());

describe("api()", () => {
  it("returns parsed json on success", async () => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue(new Response(JSON.stringify({ ok: 1 }), { status: 200 })));
    await expect(api<{ ok: number }>("/x")).resolves.toEqual({ ok: 1 });
  });
  it("throws ApiError on 4xx/5xx", async () => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue(new Response("{}", { status: 403 })));
    await expect(api("/x")).rejects.toBeInstanceOf(ApiError);
  });
});
