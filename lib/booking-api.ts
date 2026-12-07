const url = process.env.NEXT_PUBLIC_SUPABASE_URL?.replace(/\/$/, "");
const apiKey = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;

export const bookingAvailable = Boolean(
  url && /^https:\/\/[^/?#]+$/.test(url) && apiKey?.startsWith("sb_publishable_"),
);

export type BookingApiErrorCode =
  | "UNCONFIGURED"
  | "BAD_REQUEST"
  | "UNAUTHORIZED"
  | "CONFLICT"
  | "INVALID_RESPONSE"
  | "SERVER_ERROR"
  | "NETWORK_ERROR";

export class BookingApiError extends Error {
  readonly code: BookingApiErrorCode;
  readonly status?: number;
  readonly providerCode?: string;

  constructor(code: BookingApiErrorCode, message: string, status?: number, providerCode?: string) {
    super(message);
    this.name = "BookingApiError";
    this.code = code;
    this.status = status;
    this.providerCode = providerCode;
  }
}

export function mapHttpStatusToErrorCode(status: number): BookingApiErrorCode {
  if (status === 401 || status === 403) return "UNAUTHORIZED";
  if (status === 409) return "CONFLICT";
  if (status >= 400 && status < 500) return "BAD_REQUEST";
  return "SERVER_ERROR";
}

export async function bookingApi<T>(
  path: string,
  options: {
    method?: "GET" | "POST" | "PATCH";
    body?: object;
    token?: string;
    validate?: (data: unknown) => data is T;
  } = {},
): Promise<T> {
  if (!bookingAvailable || !apiKey) {
    throw new BookingApiError("UNCONFIGURED", "Booking API is unconfigured");
  }

  const { method = "GET", body, token, validate } = options;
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
    }).catch(() => {
      throw new BookingApiError("NETWORK_ERROR", "Unable to reach booking API");
    });

    if (!response.ok) {
      const error: unknown = await response.json().catch(() => null);
      const providerCode = error && typeof error === "object" && "error_code" in error &&
        typeof error.error_code === "string" ? error.error_code : undefined;
      throw new BookingApiError(
        mapHttpStatusToErrorCode(response.status),
        `Booking API returned ${response.status}`,
        response.status,
        providerCode,
      );
    }

    const data: unknown = await response.json().catch(() => {
      throw new BookingApiError("INVALID_RESPONSE", "Booking API returned invalid JSON");
    });
    if (validate && !validate(data)) {
      throw new BookingApiError("INVALID_RESPONSE", "Booking API returned unexpected payload");
    }
    return data as T;
  } finally {
    clearTimeout(timeout);
  }
}
