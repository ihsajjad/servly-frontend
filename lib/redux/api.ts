import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

// Union type for either a successful response or a Zod validation error
export type ApiResponse<T = any> = {
  success: boolean;
  message: string;
  data: T;
};

type ApiError = {
  status: number;
  data: {
    success: boolean;
    message: string;
  };
};

export const api = createApi({
  baseQuery: fetchBaseQuery({
    baseUrl: process.env.NEXT_PUBLIC_API_BASE_URL,
    credentials: "include",
  }),
  reducerPath: "api",
  tagTypes: [],
  endpoints: (builder) => ({}),
});

export const {} = api;
