"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useSelector } from "react-redux";
import { Box } from "@mui/material";
import LoginForm from "../../../components/auth/LoginForm";
import {
  selectIsAuthenticated,
  selectAuthInitialising,
} from "../../../features/auth/authSlice";
import PageLoader from "../../../components/common/PageLoader";

export default function LoginPage() {
  const router = useRouter();
  const isAuthenticated = useSelector(selectIsAuthenticated);
  const isInitialising = useSelector(selectAuthInitialising);

  // Redirect already-authenticated users away from the login page
  useEffect(() => {
    if (!isInitialising && isAuthenticated) {
      router.replace("/dashboard");
    }
  }, [isInitialising, isAuthenticated, router]);

  if (isInitialising) return <PageLoader />;

  return (
    <Box
      sx={{
        minHeight: "calc(100vh - 64px)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        px: 2,
        py: 6,
        background: "linear-gradient(135deg, #EEF2FF 0%, #FDF2F8 50%, #F0FDF4 100%)",
      }}
    >
      <LoginForm />
    </Box>
  );
}
