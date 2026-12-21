/**
 * api.ts - single fetch wrapper.
 * - credentials: "include" sends the httpOnly session cookie (token is never read by JS).
 * - Throws ApiError on non-2xx.
 */
import { ApiError } from "./errors";

export async function api<T>(path: string, init: RequestInit = {}): Promise<T> {
  const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}${path}`, {
    ...init,
    credentials: "include",
    headers: {
      "Content-Type": "application/json",
      ...init.headers,
    },
  });

  if (!res.ok) throw new ApiError(res.status, await res.json().catch(() => null));
  // 204 No Content has no body.
  if (res.status === 204) return undefined as T;
  return res.json() as Promise<T>;
}

/** Helper for JSON POST/PUT/PATCH bodies. */
export const apiSend = <T>(path: string, method: "POST" | "PUT" | "PATCH" | "DELETE", body?: unknown, headers?: HeadersInit) =>
  api<T>(path, { method, body: body === undefined ? undefined : JSON.stringify(body), headers });
