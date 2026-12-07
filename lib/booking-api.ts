const url = process.env.NEXT_PUBLIC_SUPABASE_URL?.replace(/\/$/, "");
const apiKey = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;

export const bookingAvailable = Boolean(
  url && /^https:\/\/[^/?#]+$/.test(url) && apiKey?.startsWith("sb_publishable_"),
);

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
    signal: AbortSignal.timeout(12000),
  });
  if (!response.ok) throw new Error(`Booking API returned ${response.status}`);
  return response.json() as Promise<T>;
}
