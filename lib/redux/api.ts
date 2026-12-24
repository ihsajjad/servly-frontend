import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import {
  CategoryType,
  PaginatedData,
  ProviderProfileType,
  ProvidersQuery,
  ProviderStatus,
  UserRoleType,
  UsersQuery,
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
  tagTypes: ["CurrentUser", "Providers", "Users"],
  endpoints: (builder) => ({
    // =============================== PUBLIC APIS ==========================================
    uploadFile: builder.mutation<ApiResponse<{ url: string }>, FormData>({
      query: (data) => ({
        url: "/api/global/upload",
        method: "POST",
        body: data,
      }),
    }),

    getCategories: builder.query<ApiResponse<CategoryType[]>, void>({
      query: () => "/api/global/all-categories",
    }),

    // ================================ USER APIS =========================================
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

    getUsers: builder.query<ApiResponse<PaginatedData<UserType>>, UsersQuery>({
      query: (params) => ({
        url: "/api/user/all-users",
        params,
      }),
      providesTags: ["Users"],
    }),

    changeUserRole: builder.mutation<
      ApiResponse<UserType>,
      { userId: string; role: UserRoleType }
    >({
      query: (data) => ({
        url: "/api/user/change-role",
        method: "PUT",
        headers: { "Content-Type": "Application/json" },
        body: data,
      }),
      invalidatesTags: ["Users"],
    }),

    changeBlockStatus: builder.mutation<
      ApiResponse<UserType>,
      { userId: string; isBlocked: boolean }
    >({
      query: (data) => ({
        url: "/api/user/change-isblock",
        method: "PUT",
        headers: { "Content-Type": "Application/json" },
        body: data,
      }),
      invalidatesTags: ["Users"],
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

    changeProviderStatus: builder.mutation<
      ApiResponse<ProviderProfileType>,
      { providerId: string; status: ProviderStatus }
    >({
      query: (data) => ({
        url: "/api/provider/change-status",
        method: "PUT",
        headers: { "Content-Type": "Application/json" },
        body: data,
      }),
      invalidatesTags: ["Providers"],
    }),
  }),
});

export const {
  useUploadFileMutation,
  useGetCategoriesQuery,
  useSignUpMutation,
  useSignInMutation,
  useGetCurrentUserQuery,
  useSignOutMutation,
  useGetUsersQuery,
  useChangeUserRoleMutation,
  useChangeBlockStatusMutation,
  useApplyProviderMutation,
  useGetProvidersQuery,
  useChangeProviderStatusMutation,
} = api;
