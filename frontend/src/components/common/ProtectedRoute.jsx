"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useDispatch } from "react-redux";
import { fetchMe } from "../../features/auth/authThunks";
import {
  selectIsAuthenticated,
  selectAuthInitialising,
} from "../../features/auth/authSlice";
import { useSelector } from "react-redux";
import PageLoader from "./PageLoader";

/**
 * Wraps a protected page. On mount, dispatches fetchMe() to rehydrate the
 * session from the httpOnly cookie. Redirects to /login if unauthenticated.
 */
export default function ProtectedRoute({ children }) {
  const dispatch = useDispatch();
  const router = useRouter();
  const isAuthenticated = useSelector(selectIsAuthenticated);
  const isInitialising = useSelector(selectAuthInitialising);

  useEffect(() => {
    dispatch(fetchMe());
  }, [dispatch]);

  useEffect(() => {
    if (!isInitialising && !isAuthenticated) {
      router.replace("/login");
    }
  }, [isInitialising, isAuthenticated, router]);

  if (isInitialising) {
    return <PageLoader message="Verifying your session..." />;
  }

  if (!isAuthenticated) {
    return null;
  }

  return children;
}
