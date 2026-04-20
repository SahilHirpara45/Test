"use client";

import { useState } from "react";
import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  Avatar,
  Box,
  IconButton,
  Menu,
  MenuItem,
  ListItemIcon,
  ListItemText,
  Divider,
  Chip,
} from "@mui/material";
import {
  Dashboard as DashboardIcon,
  Logout as LogoutIcon,
  Person as PersonIcon,
  AutoAwesome as LogoIcon,
  KeyboardArrowDown as ArrowDownIcon,
} from "@mui/icons-material";
import Link from "next/link";
import { useRouter } from "next/navigation";
import useAuth from "../../hooks/useAuth";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

export default function Navbar() {
  const { user, isAuthenticated, logout } = useAuth();
  const router = useRouter();
  const [anchorEl, setAnchorEl] = useState(null);

  const handleMenuOpen = (e) => setAnchorEl(e.currentTarget);
  const handleMenuClose = () => setAnchorEl(null);

  const handleLogout = async () => {
    handleMenuClose();
    await logout();
  };

  const avatarSrc = user?.avatar ? `${API_URL}${user.avatar}` : undefined;

  return (
    <AppBar
      position="sticky"
      elevation={0}
      sx={{
        backgroundColor: "rgba(255,255,255,0.9)",
        backdropFilter: "blur(12px)",
        borderBottom: "1px solid",
        borderColor: "divider",
      }}
    >
      <Toolbar sx={{ maxWidth: 1200, mx: "auto", width: "100%", px: { xs: 2, sm: 3 } }}>
        {/* Logo */}
        <Box
          component={Link}
          href={isAuthenticated ? "/dashboard" : "/"}
          sx={{
            display: "flex",
            alignItems: "center",
            gap: 1,
            textDecoration: "none",
            flexGrow: 1,
          }}
        >
          <Box
            sx={{
              width: 36,
              height: 36,
              borderRadius: "10px",
              background: "linear-gradient(135deg, #6366F1, #EC4899)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <LogoIcon sx={{ color: "white", fontSize: 20 }} />
          </Box>
          <Typography
            variant="h6"
            sx={{
              fontWeight: 800,
              background: "linear-gradient(135deg, #6366F1, #EC4899)",
              backgroundClip: "text",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              letterSpacing: "-0.5px",
            }}
          >
            AuthHub
          </Typography>
        </Box>

        {/* Right-side controls */}
        {isAuthenticated ? (
          <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
            <Button
              component={Link}
              href="/dashboard"
              startIcon={<DashboardIcon />}
              sx={{
                color: "text.primary",
                display: { xs: "none", sm: "flex" },
              }}
            >
              Dashboard
            </Button>

            {/* User menu */}
            <Box
              onClick={handleMenuOpen}
              sx={{
                display: "flex",
                alignItems: "center",
                gap: 1,
                cursor: "pointer",
                borderRadius: "40px",
                padding: "4px 12px 4px 4px",
                border: "1px solid",
                borderColor: "divider",
                "&:hover": { backgroundColor: "action.hover" },
                transition: "background-color 0.2s",
              }}
            >
              <Avatar
                src={avatarSrc}
                alt={user?.name}
                sx={{ width: 32, height: 32 }}
              >
                {user?.name?.[0]?.toUpperCase()}
              </Avatar>
              <Typography
                variant="body2"
                fontWeight={600}
                sx={{ display: { xs: "none", sm: "block" }, color: "text.primary" }}
              >
                {user?.name}
              </Typography>
              <ArrowDownIcon sx={{ fontSize: 16, color: "text.secondary" }} />
            </Box>

            <Menu
              anchorEl={anchorEl}
              open={Boolean(anchorEl)}
              onClose={handleMenuClose}
              transformOrigin={{ horizontal: "right", vertical: "top" }}
              anchorOrigin={{ horizontal: "right", vertical: "bottom" }}
              PaperProps={{
                elevation: 3,
                sx: { borderRadius: 2, minWidth: 220, mt: 1 },
              }}
            >
              <Box sx={{ px: 2, py: 1.5 }}>
                <Typography variant="subtitle2" fontWeight={700}>
                  {user?.name}
                </Typography>
                <Typography variant="caption" color="text.secondary">
                  {user?.email}
                </Typography>
                <Box mt={0.5}>
                  <Chip
                    label={user?.role}
                    size="small"
                    color={user?.role === "admin" ? "secondary" : "primary"}
                    variant="outlined"
                    sx={{ height: 20, fontSize: 11 }}
                  />
                </Box>
              </Box>
              <Divider />
              <MenuItem onClick={() => { handleMenuClose(); router.push("/dashboard"); }}>
                <ListItemIcon><DashboardIcon fontSize="small" /></ListItemIcon>
                <ListItemText>Dashboard</ListItemText>
              </MenuItem>
              <Divider />
              <MenuItem onClick={handleLogout} sx={{ color: "error.main" }}>
                <ListItemIcon>
                  <LogoutIcon fontSize="small" sx={{ color: "error.main" }} />
                </ListItemIcon>
                <ListItemText>Log Out</ListItemText>
              </MenuItem>
            </Menu>
          </Box>
        ) : (
          <Box sx={{ display: "flex", gap: 1 }}>
            <Button
              component={Link}
              href="/login"
              variant="outlined"
              sx={{ borderRadius: "20px" }}
            >
              Log In
            </Button>
            <Button
              component={Link}
              href="/register"
              variant="contained"
              sx={{ borderRadius: "20px" }}
            >
              Sign Up
            </Button>
          </Box>
        )}
      </Toolbar>
    </AppBar>
  );
}
