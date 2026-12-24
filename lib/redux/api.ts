import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import {
  PaginatedData,
  ProviderProfileType,
  ProvidersQuery,
  UserType,
} from "../data-types";
import { ProviderApplyPayload } from "@/app/provider-apply/(components)/provider-application-form";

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
  tagTypes: ["CurrentUser", "Providers"],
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

    uploadFile: builder.mutation<ApiResponse<{ url: string }>, FormData>({
      query: (data) => ({
        url: "/api/global/upload",
        method: "POST",
        body: data,
      }),
    }),

    applyProvider: builder.mutation<
      ApiResponse<ProviderProfileType>,
      ProviderApplyPayload
    >({
      query: (data) => ({
        url: "/api/provider/apply",
        method: "POST",
        body: data,
      }),
    }),

    getProviders: builder.query<
      ApiResponse<PaginatedData<ProviderProfileType>>,
      ProvidersQuery
    >({
      query: (params) => ({
        url: "/api/provider/all-providers",
        params,
      }),
      providesTags: ["Providers"],
    }),
  }),
});

export const {
  useSignUpMutation,
  useSignInMutation,
  useGetCurrentUserQuery,
  useSignOutMutation,
  useUploadFileMutation,
  useApplyProviderMutation,
  useGetProvidersQuery,
} = api;
