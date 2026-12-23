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
  tagTypes: ["CurrentUser"],
  endpoints: (builder) => ({
    getCurrentUser: builder.query<ApiResponse<UserType>, void>({
      query: () => "/api/user/me",
      providesTags: ["CurrentUser"],
    }),

    signUp: builder.mutation<ApiResponse<UserType>, FormData>({
      query: (data) => ({
        url: "/api/user/sign-up",
        method: "POST",
        body: data,
      }),
    }),

    signIn: builder.mutation<
      ApiResponse<UserType>,
      { email: string; password: string }
    >({
      query: (data) => ({
        url: "/api/user/sign-in",
        method: "POST",
        headers: { "Content-Type": "Application/json" },
        body: data,
      }),
    }),

    signOut: builder.mutation<ApiResponse, void>({
      query: (data) => ({
        url: "/api/user/sign-out",
        method: "POST",
      }),
      invalidatesTags: ["CurrentUser"],
    }),
  }),
});

export const {
  useSignUpMutation,
  useSignInMutation,
  useGetCurrentUserQuery,
  useSignOutMutation,
} = api;
