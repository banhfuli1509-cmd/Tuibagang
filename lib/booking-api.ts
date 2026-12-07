const url = process.env.NEXT_PUBLIC_SUPABASE_URL?.replace(/\/$/, "");
const apiKey = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;

export const bookingAvailable = Boolean(
  url && /^https:\/\/[^/?#]+$/.test(url) && apiKey?.startsWith("sb_publishable_"),
);

export class BookingHttpError extends Error {
  constructor(readonly status: number, readonly code?: string) {
    super(`Booking API returned ${status}`);
    this.name = "BookingHttpError";
  }
}

export async function bookingApi<T>(
  path: string,
  options: {
    method?: "GET" | "POST" | "PATCH";
    body?: object;
    token?: string;
  } = {},
): Promise<T> {
  if (!bookingAvailable || !apiKey) throw new Error("Booking API is unconfigured");
  const { method = "GET", body, token } = options;
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 12000);
  try {
    const response = await fetch(`${url}${path}`, {
      method,
      cache: "no-store",
      headers: {
        apikey: apiKey,
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
        ...(body ? { "Content-Type": "application/json" } : {}),
        ...(method === "PATCH" ? { Prefer: "return=representation" } : {}),
      },
      body: body ? JSON.stringify(body) : undefined,
      signal: controller.signal,
    });
    if (!response.ok) {
      const error: unknown = await response.json().catch(() => null);
      const code = error && typeof error === "object" && "error_code" in error &&
        typeof error.error_code === "string" ? error.error_code : undefined;
      throw new BookingHttpError(response.status, code);
    }
    return await response.json() as T;
  } finally {
    clearTimeout(timeout);
  }
}
