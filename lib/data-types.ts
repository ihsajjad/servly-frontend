export type UserRoleType = "CUSTOMER" | "PROVIDER" | "ADMIN";
export type UserType = {
  _id: string;
  avatar?: string;
  name: string;
  email: string;
  role: UserRoleType;
};
