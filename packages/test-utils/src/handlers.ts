/** handlers.ts - MSW request handlers that fake the backend API in tests. */
import { http, HttpResponse } from "msw";
import { orderFixture } from "./fixtures";

export const handlers = [
  http.get("*/branches/:branchId/orders", () => HttpResponse.json([orderFixture])),
];
