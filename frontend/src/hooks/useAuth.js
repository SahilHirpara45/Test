"use client";

import { useSelector, useDispatch } from "react-redux";
import { useRouter } from "next/navigation";
import {
  selectUser,
  selectIsAuthenticated,
  selectAuthLoading,
  selectAuthInitialising,
  selectAuthError,
  clearError,
} from "../features/auth/authSlice";
import { logoutUser } from "../features/auth/authThunks";

/**
 * Convenience hook to access auth state and actions.
 */
const useAuth = () => {
  const dispatch = useDispatch();
  const router = useRouter();

  const user = useSelector(selectUser);
  const isAuthenticated = useSelector(selectIsAuthenticated);
  const isLoading = useSelector(selectAuthLoading);
  const isInitialising = useSelector(selectAuthInitialising);
  const error = useSelector(selectAuthError);

  const logout = async () => {
    await dispatch(logoutUser());
    router.push("/login");
  };

  const clearAuthError = () => dispatch(clearError());

  return {
    user,
    isAuthenticated,
    isLoading,
    isInitialising,
    error,
    logout,
    clearAuthError,
  };
};

export default useAuth;
