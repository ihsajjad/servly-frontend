import { SerializedError } from "@reduxjs/toolkit";
import { FetchBaseQueryError } from "@reduxjs/toolkit/query";

export { cn } from "cn";

// helper — put in lib/error.ts
export function getMutationError(
  error: FetchBaseQueryError | SerializedError,
): string {
  // 1. HTTP error from server with a body
  if ("data" in error) {
    const body = error.data as { message?: string } | undefined;
    if (body?.message) return body.message;
  }
  // 2. SerializedError (client-side throw)
  if ("message" in error && error.message) return error.message;
  // 3. Network / fallback
  return "Failed to sign up!";
}
