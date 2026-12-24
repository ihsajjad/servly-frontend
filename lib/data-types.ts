export type UserRoleType = "CUSTOMER" | "PROVIDER" | "ADMIN";
export type UserType = {
  _id: string;
  avatar?: string;
  name: string;
  email: string;
  role: UserRoleType;
  isBlocked: boolean;
  createdAt: string;
  updatedAt: string;
};

export type ProviderStatus = "PENDING" | "VERIFIED" | "REJECTED" | "SUSPENDED";

export type ProviderProfileType = {
  _id: string;
  userId:
    | string
    | {
        _id: string;
        name: string;
        email: string;
        avatar?: string;
        phone?: string;
      };
  bio?: string;
  skills: string[];
  experienceYears: number;
  hourlyRate?: number;
  city: string;
  address?: string;
  nidNumber: string;
  nidImageUrl: string;
  certificateUrl?: string;
  status: ProviderStatus;
  ratingAvg: number;
  totalReviews: number;
  createdAt: string;
  updatedAt: string;
};

export type PaginatedData<T = unknown> = {
  data: T[];
  page: number;
  limit: number;
  total: number;
  pages: number;
};

export type ProvidersQuery = {
  page?: number;
  limit?: number;
  search?: string;
  status?: string;
  city?: string;
  sortBy?: string;
  sortOrder?: "asc" | "desc";
};

export type UsersQuery = {
  page?: number;
  limit?: number;
  search?: string;
  role?: "CUSTOMER" | "PROVIDER" | "ADMIN";
  isBlocked?: "true" | "false";
  sortBy?: string;
  sortOrder?: "asc" | "desc";
};

export type CategoryType = {
  _id: string;
  name: string;
  slug: string;
  icon?: string;
  createdAt: string;
  updatedAt: string;
};
