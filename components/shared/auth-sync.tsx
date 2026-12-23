"use client";

import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { useGetCurrentUserQuery } from "@/lib/redux/api";
import { clearUser, setLoading, setUser } from "@/lib/redux/features/authSlice";

export function AuthSync() {
  const dispatch = useDispatch();
  const { data, isLoading, isError } = useGetCurrentUserQuery();

  useEffect(() => {
    dispatch(setLoading(isLoading));
    if (data?.data) dispatch(setUser(data.data));
    else if (isError) dispatch(clearUser());
  }, [data, isLoading, isError, dispatch]);

  return null;
}
