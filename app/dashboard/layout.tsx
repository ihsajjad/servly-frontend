import PrivateRoute from "@/components/shared/private-route";
import React, { ReactNode } from "react";

const layout = ({ children }: { children: ReactNode }) => {
  return <PrivateRoute>{children}</PrivateRoute>;
};

export default layout;
