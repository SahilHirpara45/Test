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

  useEffect(() => {
    loadUsers(page, search);
  }, [page, search, loadUsers]);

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
    <Box sx={{ minHeight: "calc(100vh - 64px)", py: 5 }}>
      <Container maxWidth="lg">
        <Paper
          variant="outlined"
          sx={{ p: { xs: 3, sm: 4 }, mb: 5 }}
        >
          <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
            <Avatar src={avatarSrc} alt={user?.name} sx={{ width: 56, height: 56 }}>
              {user?.name?.[0]?.toUpperCase()}
            </Avatar>
            <Box>
              <Typography variant="h5" fontWeight={700} gutterBottom sx={{ mb: 0.5 }}>
                Welcome back, {user?.name?.split(" ")[0]}!
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Here&apos;s a look at everyone in the community.
              </Typography>
            </Box>
          </Box>
        </Paper>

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
          <Box sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
            <PeopleIcon fontSize="small" />
            <Box>
              <Typography variant="h6" fontWeight={700}>All Users</Typography>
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
                variant="outlined"
              />
            )}
          </Box>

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
                    <SearchIcon sx={{ fontSize: 18 }} />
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

        {error && (
          <Alert severity="error" sx={{ mb: 3 }}>
            {error}
          </Alert>
        )}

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
                <Box sx={{ textAlign: "center", py: 10 }}>
                  <PeopleIcon sx={{ fontSize: 48, opacity: 0.3, mb: 2 }} />
                  <Typography variant="h6" fontWeight={600} gutterBottom>
                    No users found
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    {search
                      ? `No results for "${search}". Try a different search.`
                      : "Be the first to join!"}
                  </Typography>
                </Box>
              </Grid>
            )}
        </Grid>

        {pagination && pagination.totalPages > 1 && (
          <Box sx={{ display: "flex", justifyContent: "center", mt: 6 }}>
            <Pagination
              count={pagination.totalPages}
              page={page}
              onChange={handlePageChange}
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
