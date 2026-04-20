"use client";

import { useEffect, useState, useCallback } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  Box,
  Container,
  Typography,
  Grid,
  TextField,
  InputAdornment,
  Pagination,
  Alert,
  Chip,
  Avatar,
  Paper,
  Fade,
  IconButton,
  Tooltip,
} from "@mui/material";
import {
  Search as SearchIcon,
  People as PeopleIcon,
  Refresh as RefreshIcon,
  Close as CloseIcon,
} from "@mui/icons-material";
import { fetchAllUsers } from "../../features/users/usersThunks";
import {
  selectUsers,
  selectUsersPagination,
  selectUsersLoading,
  selectUsersError,
} from "../../features/users/usersSlice";
import ProtectedRoute from "../../components/common/ProtectedRoute";
import UserCard, { UserCardSkeleton } from "../../components/users/UserCard";
import useAuth from "../../hooks/useAuth";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

function DashboardContent() {
  const dispatch = useDispatch();
  const { user } = useAuth();

  const users = useSelector(selectUsers);
  const pagination = useSelector(selectUsersPagination);
  const isLoading = useSelector(selectUsersLoading);
  const error = useSelector(selectUsersError);

  const [page, setPage] = useState(1);
  const [searchInput, setSearchInput] = useState("");
  const [search, setSearch] = useState("");

  const loadUsers = useCallback(
    (currentPage = 1, currentSearch = "") => {
      dispatch(
        fetchAllUsers({
          page: currentPage,
          limit: 12,
          ...(currentSearch && { search: currentSearch }),
        })
      );
    },
    [dispatch]
  );

  // Initial load
  useEffect(() => {
    loadUsers(page, search);
  }, [page, search, loadUsers]);

  // Debounced search
  useEffect(() => {
    const timer = setTimeout(() => {
      setSearch(searchInput);
      setPage(1);
    }, 400);
    return () => clearTimeout(timer);
  }, [searchInput]);

  const handlePageChange = (_e, value) => setPage(value);

  const handleClearSearch = () => {
    setSearchInput("");
    setSearch("");
    setPage(1);
  };

  const avatarSrc = user?.avatar ? `${API_URL}${user.avatar}` : undefined;

  return (
    <Box
      sx={{
        minHeight: "calc(100vh - 64px)",
        background: "linear-gradient(180deg, #F8FAFC 0%, #EEF2FF 100%)",
        py: 5,
      }}
    >
      <Container maxWidth="lg">
        {/* Hero / Welcome banner */}
        <Paper
          elevation={0}
          sx={{
            p: { xs: 3, sm: 4 },
            mb: 5,
            borderRadius: 4,
            background: "linear-gradient(135deg, #6366F1 0%, #8B5CF6 50%, #EC4899 100%)",
            color: "white",
            overflow: "hidden",
            position: "relative",
          }}
        >
          {/* Decorative circles */}
          {[
            { size: 200, top: -80, right: -50, opacity: 0.1 },
            { size: 140, top: 20, right: 100, opacity: 0.08 },
            { size: 80, bottom: -20, right: 220, opacity: 0.12 },
          ].map((circle, i) => (
            <Box
              key={i}
              sx={{
                position: "absolute",
                width: circle.size,
                height: circle.size,
                borderRadius: "50%",
                bgcolor: "white",
                opacity: circle.opacity,
                top: circle.top,
                right: circle.right,
                bottom: circle.bottom,
                pointerEvents: "none",
              }}
            />
          ))}

          <Box sx={{ display: "flex", alignItems: "center", gap: 2, position: "relative" }}>
            <Avatar
              src={avatarSrc}
              alt={user?.name}
              sx={{
                width: 64,
                height: 64,
                border: "3px solid rgba(255,255,255,0.4)",
                fontSize: "1.5rem",
                fontWeight: 700,
                bgcolor: "rgba(255,255,255,0.2)",
              }}
            >
              {user?.name?.[0]?.toUpperCase()}
            </Avatar>
            <Box>
              <Typography variant="h4" fontWeight={800} gutterBottom sx={{ mb: 0.5 }}>
                Welcome back, {user?.name?.split(" ")[0]}!
              </Typography>
              <Typography variant="body1" sx={{ opacity: 0.85 }}>
                Here&apos;s a look at everyone in the community.
              </Typography>
            </Box>
          </Box>
        </Paper>

        {/* Toolbar */}
        <Box
          sx={{
            display: "flex",
            alignItems: { xs: "stretch", sm: "center" },
            flexDirection: { xs: "column", sm: "row" },
            justifyContent: "space-between",
            gap: 2,
            mb: 4,
          }}
        >
          {/* Title + count */}
          <Box sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
            <PeopleIcon sx={{ color: "primary.main", fontSize: 28 }} />
            <Box>
              <Typography variant="h5" fontWeight={700}>
                All Users
              </Typography>
              {pagination && (
                <Typography variant="body2" color="text.secondary">
                  {pagination.total} member{pagination.total !== 1 ? "s" : ""} total
                </Typography>
              )}
            </Box>
            {search && (
              <Chip
                label={`"${search}"`}
                size="small"
                onDelete={handleClearSearch}
                color="primary"
                variant="outlined"
              />
            )}
          </Box>

          {/* Search + refresh */}
          <Box sx={{ display: "flex", gap: 1, alignItems: "center" }}>
            <TextField
              size="small"
              placeholder="Search by name or email…"
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
              sx={{ minWidth: { xs: "100%", sm: 280 } }}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <SearchIcon sx={{ fontSize: 18, color: "text.disabled" }} />
                  </InputAdornment>
                ),
                endAdornment: searchInput ? (
                  <InputAdornment position="end">
                    <IconButton size="small" onClick={handleClearSearch}>
                      <CloseIcon sx={{ fontSize: 16 }} />
                    </IconButton>
                  </InputAdornment>
                ) : null,
              }}
            />
            <Tooltip title="Refresh">
              <IconButton
                onClick={() => loadUsers(page, search)}
                disabled={isLoading}
                sx={{ border: "1px solid", borderColor: "divider" }}
              >
                <RefreshIcon sx={{ fontSize: 20 }} />
              </IconButton>
            </Tooltip>
          </Box>
        </Box>

        {/* Error */}
        {error && (
          <Alert severity="error" sx={{ mb: 3, borderRadius: 2 }}>
            {error}
          </Alert>
        )}

        {/* User grid */}
        <Grid container spacing={3}>
          {isLoading
            ? Array.from({ length: 12 }).map((_, i) => (
                <Grid item xs={12} sm={6} md={4} key={i}>
                  <UserCardSkeleton />
                </Grid>
              ))
            : users.length > 0
            ? users.map((u) => (
                <Fade in key={u._id} timeout={300}>
                  <Grid item xs={12} sm={6} md={4}>
                    <UserCard user={u} />
                  </Grid>
                </Fade>
              ))
            : (
              <Grid item xs={12}>
                <Box
                  sx={{
                    textAlign: "center",
                    py: 10,
                    color: "text.secondary",
                  }}
                >
                  <PeopleIcon sx={{ fontSize: 64, opacity: 0.2, mb: 2 }} />
                  <Typography variant="h6" fontWeight={600} gutterBottom>
                    No users found
                  </Typography>
                  <Typography variant="body2">
                    {search
                      ? `No results for "${search}". Try a different search.`
                      : "Be the first to join!"}
                  </Typography>
                </Box>
              </Grid>
            )}
        </Grid>

        {/* Pagination */}
        {pagination && pagination.totalPages > 1 && (
          <Box sx={{ display: "flex", justifyContent: "center", mt: 6 }}>
            <Pagination
              count={pagination.totalPages}
              page={page}
              onChange={handlePageChange}
              color="primary"
              size="large"
              showFirstButton
              showLastButton
            />
          </Box>
        )}
      </Container>
    </Box>
  );
}

export default function DashboardPage() {
  return (
    <ProtectedRoute>
      <DashboardContent />
    </ProtectedRoute>
  );
}
