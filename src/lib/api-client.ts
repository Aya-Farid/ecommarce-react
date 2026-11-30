import "server-only";
import { cookies } from "next/headers";

export class ApiError extends Error {
  constructor(
    message: string,
    public readonly status: number,
  ) {
    super(message);
    this.name = "ApiError";
  }
}

function getApiBaseUrl() {
  const baseUrl = process.env.API_BASE_URL;

  if (!baseUrl) {
    throw new Error("API_BASE_URL is not configured. Add it to .env.local.");
  }

  return baseUrl.replace(/\/$/, "");
}

interface ApiRequestOptions extends Omit<RequestInit, "body"> {
  body?: unknown;
  authenticated?: boolean;
  authTokenHeader?: "authorization" | "token";
  responseType?: "json" | "empty";
}

export async function apiRequest<T>(
  path: string,
  options: ApiRequestOptions = {},
): Promise<T> {
  const { body, headers, authenticated = false, authTokenHeader = "authorization", responseType = "json", ...requestOptions } = options;
  const method = requestOptions.method?.toUpperCase() ?? "GET";
  const requestHeaders = new Headers(headers);
  if (body !== undefined && !requestHeaders.has("Content-Type")) {
    requestHeaders.set("Content-Type", "application/json");
  }
  if (authenticated) {
    const token = (await cookies()).get("freshcart_token")?.value;
    if (!token) throw new ApiError("Please sign in to continue.", 401);
    requestHeaders.set(
      authTokenHeader === "token" ? "token" : "Authorization",
      authTokenHeader === "token" ? token : `Bearer ${token}`,
    );
  }

  const response = await fetch(`${getApiBaseUrl()}${path}`, {
    ...requestOptions,
    headers: requestHeaders,
    body: body === undefined ? undefined : JSON.stringify(body),
    ...(method === "GET" && !authenticated ? { next: { revalidate: 60 } } : { cache: "no-store" }),
  });

  if (!response.ok) {
    let message = `API request failed with status ${response.status}`;
    try {
      const errorData: unknown = await response.json();
      if (
        typeof errorData === "object" &&
        errorData !== null &&
        "message" in errorData &&
        typeof errorData.message === "string"
      ) {
        message = errorData.message;
      }
    } catch {
      // Keep the status-based message when the server doesn't return JSON.
    }
    throw new ApiError(
      message,
      response.status,
    );
  }

  if (responseType === "empty") return undefined as T;

  const responseText = await response.text();
  if (!responseText.trim()) return undefined as T;
  try {
    return JSON.parse(responseText) as T;
  } catch {
    throw new ApiError("The API returned an invalid JSON response.", response.status);
  }
}

export function buildQueryString(
  params: object,
) {
  const searchParams = new URLSearchParams();

  for (const [key, value] of Object.entries(params) as [
    string,
    string | number | undefined,
  ][]) {
    if (value !== undefined && String(value).length > 0) {
      searchParams.set(key, String(value));
    }
  }

  const query = searchParams.toString();
  return query ? `?${query}` : "";
}
