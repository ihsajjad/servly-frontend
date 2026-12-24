import PrivateRoute from "@/components/shared/private-route";
import { ReactNode } from "react";

const layout = ({ children }: { children: ReactNode }) => {
  return <PrivateRoute>{children}</PrivateRoute>;
};

export default layout;
