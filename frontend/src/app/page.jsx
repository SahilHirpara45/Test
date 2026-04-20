"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useDispatch, useSelector } from "react-redux";
import { fetchMe } from "../features/auth/authThunks";
import {
  selectIsAuthenticated,
  selectAuthInitialising,
} from "../features/auth/authSlice";
import PageLoader from "../components/common/PageLoader";

/**
 * Root page — redirects to /dashboard if authenticated, /login if not.
 */
export default function HomePage() {
  const dispatch = useDispatch();
  const router = useRouter();
  const isAuthenticated = useSelector(selectIsAuthenticated);
  const isInitialising = useSelector(selectAuthInitialising);

  useEffect(() => {
    dispatch(fetchMe());
  }, [dispatch]);

  useEffect(() => {
    if (!isInitialising) {
      router.replace(isAuthenticated ? "/dashboard" : "/login");
    }
  }, [isInitialising, isAuthenticated, router]);

  return <PageLoader message="Loading AuthHub..." />;
}
