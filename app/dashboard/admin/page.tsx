import React from "react";
import SecureAdmin from "./(components)/secure-admin";
import PrivateRoute from "@/components/shared/private-route";

const page = () => {
  return (
    <PrivateRoute>
      <SecureAdmin>
        <div>page</div>
      </SecureAdmin>
    </PrivateRoute>
  );
};

export default page;
