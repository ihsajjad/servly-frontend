import { ReactNode } from "react";

import DashboardLayout from "../(components)/dashboard-layout";

const AdminDashboardLayout = ({ children }: { children: ReactNode }) => {
  return <DashboardLayout>{children}</DashboardLayout>;
};

export default AdminDashboardLayout;
