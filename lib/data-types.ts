export type UserRoleType = "CUSTOMER" | "PROVIDER" | "ADMIN";
export type UserType = {
  _id: string;
  avatar?: string;
  name: string;
  email: string;
  role: UserRoleType;
};

export type ProviderStatus = "PENDING" | "VERIFIED" | "REJECTED" | "SUSPENDED";

export type ProviderProfileType = {
  _id: string;
  userId: string;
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
  createdAt: Date;
  updatedAt: Date;
};

export type PaginatedData<T = unknown> = {
  data: T[];
  page: number;
  limit: number;
  total: number;
  pages: number;
};
