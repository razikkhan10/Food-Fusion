/** server.ts - MSW node server. Call server.listen() in a test's beforeAll, server.close() in afterAll. */
import { setupServer } from "msw/node";
import { handlers } from "./handlers";

export const server = setupServer(...handlers);
