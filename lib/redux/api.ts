import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import { UserType } from "../data-types";

type ApiError = {
  status: number;
  data: {
    success: boolean;
    message: string;
  };
};

// Union type for either a successful response or a Zod validation error
export type ApiResponse<T = unknown> = {
  success: boolean;
  message: string;
  data: T;
};

export const api = createApi({
  baseQuery: fetchBaseQuery({
    baseUrl: process.env.NEXT_PUBLIC_API_BASE_URL,
    credentials: "include",
  }),
  reducerPath: "api",
  tagTypes: [],
  endpoints: (builder) => ({
    signUp: builder.mutation<ApiResponse<UserType>, FormData>({
      query: (data) => ({
        url: "/api/user/sign-up",
        method: "POST",
        body: data,
      }),
    }),
  }),
});

export const { useSignUpMutation } = api;
