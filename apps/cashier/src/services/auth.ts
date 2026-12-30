// Frontend functions for the real backend. NOT CALLED YET.
// The session id should live in an httpOnly cookie set by the server,
// so frontend code never reads or stores it.

// Send the existing authentication request contract and return the typed JSON response.
async function post<T>(url: string, body: unknown): Promise<T> {
  const res = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
    credentials: "include", // sends and receives the session cookie
  });
  if (!res.ok) throw new Error("Request failed");
  return res.json() as Promise<T>;
}

/** Two-step authentication: verifies the OTP sent after the staff code step. */
export const verifyOtp = (challengeId: string, otp: string) =>
  post<{ role: string }>("/api/auth/verify-otp", { challengeId, otp });

/** Session verification: asks the server whether the session is still valid. */
export const verifySession = () => post<{ valid: boolean; role: string }>("/api/auth/session", {});
