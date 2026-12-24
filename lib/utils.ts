import { SerializedError } from "@reduxjs/toolkit";
import { FetchBaseQueryError } from "@reduxjs/toolkit/query";

export { cn } from "cn";

export function getMutationError(error: unknown): string {
  // FetchBaseQueryError has `status`
  if (typeof error === "object" && error !== null && "status" in error) {
    const e = error as FetchBaseQueryError;
    if ("data" in e) {
      const body = e.data as { message?: string } | undefined;
      if (body?.message) return body.message;
    }
    if (e.status === "FETCH_ERROR") return "Network error. Please try again.";
    if (e.status === "PARSING_ERROR") return "Unexpected server response.";
    if (typeof e.status === "number") return `Request failed (${e.status})`;
  }
  // SerializedError has `message`
  if (
    typeof error === "object" &&
    error !== null &&
    "message" in error &&
    typeof (error as SerializedError).message === "string"
  ) {
    return (error as SerializedError).message!;
  }
  return "Something went wrong";
}
