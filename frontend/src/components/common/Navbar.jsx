"use client";

import { useState } from "react";
import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  Avatar,
  Box,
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
    <AppBar position="sticky" elevation={1} color="default">
      <Toolbar sx={{ maxWidth: 1200, mx: "auto", width: "100%", px: { xs: 2, sm: 3 } }}>
        <Box
          component={Link}
          href={isAuthenticated ? "/dashboard" : "/"}
          sx={{ display: "flex", alignItems: "center", gap: 1, textDecoration: "none", flexGrow: 1 }}
        >
          <Typography variant="h6" fontWeight={700} color="text.primary">
            AuthHub
          </Typography>
        </Box>

        {isAuthenticated ? (
          <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
            <Button
              component={Link}
              href="/dashboard"
              startIcon={<DashboardIcon />}
              sx={{ display: { xs: "none", sm: "flex" } }}
            >
              Dashboard
            </Button>

            <Box
              onClick={handleMenuOpen}
              sx={{
                display: "flex",
                alignItems: "center",
                gap: 1,
                cursor: "pointer",
                borderRadius: 1,
                padding: "4px 8px",
                border: "1px solid",
                borderColor: "divider",
                "&:hover": { backgroundColor: "action.hover" },
              }}
            >
              <Avatar src={avatarSrc} alt={user?.name} sx={{ width: 30, height: 30 }}>
                {user?.name?.[0]?.toUpperCase()}
              </Avatar>
              <Typography
                variant="body2"
                fontWeight={600}
                sx={{ display: { xs: "none", sm: "block" } }}
              >
                {user?.name}
              </Typography>
              <ArrowDownIcon sx={{ fontSize: 16 }} />
            </Box>

            <Menu
              anchorEl={anchorEl}
              open={Boolean(anchorEl)}
              onClose={handleMenuClose}
              transformOrigin={{ horizontal: "right", vertical: "top" }}
              anchorOrigin={{ horizontal: "right", vertical: "bottom" }}
              PaperProps={{ sx: { minWidth: 200, mt: 1 } }}
            >
              <Box sx={{ px: 2, py: 1.5 }}>
                <Typography variant="subtitle2" fontWeight={700}>{user?.name}</Typography>
                <Typography variant="caption" color="text.secondary">{user?.email}</Typography>
                <Box mt={0.5}>
                  <Chip label={user?.role} size="small" variant="outlined" sx={{ height: 20, fontSize: 11 }} />
                </Box>
              </Box>
              <Divider />
              <MenuItem onClick={() => { handleMenuClose(); router.push("/dashboard"); }}>
                <ListItemIcon><DashboardIcon fontSize="small" /></ListItemIcon>
                <ListItemText>Dashboard</ListItemText>
              </MenuItem>
              <Divider />
              <MenuItem onClick={handleLogout}>
                <ListItemIcon><LogoutIcon fontSize="small" /></ListItemIcon>
                <ListItemText>Log Out</ListItemText>
              </MenuItem>
            </Menu>
          </Box>
        ) : (
          <Box sx={{ display: "flex", gap: 1 }}>
            <Button component={Link} href="/login" variant="outlined">Log In</Button>
            <Button component={Link} href="/register" variant="contained">Sign Up</Button>
          </Box>
        )}
      </Toolbar>
    </AppBar>
  );
}
