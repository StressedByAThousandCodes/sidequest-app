import { API_URL } from "../../shared/lib/config";

export type SignedInUser = {
  id: string;
  displayName: string;
  email: string | null;
  isNew: boolean;
};

export type DevSignInInput = {
  provider: "Apple" | "Google" | "Email";
  externalId: string;
  email?: string;
  displayName?: string;
};

export class ApiError extends Error {
  constructor(
    message: string,
    public readonly code?: string,
  ) {
    super(message);
    this.name = "ApiError";
  }
}

/**
 * DEVELOPMENT ONLY. Calls the API's unverified sign-in endpoint, which exists
 * only when the API runs in Development. It will be replaced by real Apple and
 * Google sign-in.
 */
export async function devSignIn(input: DevSignInInput): Promise<SignedInUser> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 10_000);

  try {
    const response = await fetch(`${API_URL}/auth/dev-sign-in`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(input),
      signal: controller.signal,
    });

    if (!response.ok) {
      let body: { code?: string; description?: string } = {};
      try {
        body = await response.json();
      } catch {
        // The server sent no readable error body; use the generic message below.
      }
      throw new ApiError(
        body.description ?? `Sign-in failed (${response.status}).`,
        body.code,
      );
    }

    return (await response.json()) as SignedInUser;
  } catch (error) {
    if (error instanceof ApiError) throw error;
    throw new ApiError(
      "Could not reach the SideQuest server. Check your connection and try again.",
    );
  } finally {
    clearTimeout(timer);
  }
}
