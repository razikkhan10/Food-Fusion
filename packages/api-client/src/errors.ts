/** errors.ts - typed error thrown for every non-2xx response, so UI can map status -> message. */
export class ApiError extends Error {
  constructor(
    public status: number,
    public body: unknown,
  ) {
    super(`API error ${status}`);
    this.name = "ApiError";
  }
}
