"use client";

import {
  Card,
  CardMedia,
  CardContent,
  Avatar,
  Typography,
  Box,
  Chip,
  Skeleton,
} from "@mui/material";
import {
  Email as EmailIcon,
  CalendarToday as CalendarIcon,
} from "@mui/icons-material";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

const DEFAULT_COVER =
  "https://images.unsplash.com/photo-1557683316-973673baf926?w=400&h=200&fit=crop";

/**
 * Displays a user's cover image, avatar, name, email, bio and role.
 */
export default function UserCard({ user }) {
  const avatarSrc = user.avatar ? `${API_URL}${user.avatar}` : undefined;
  const coverSrc = user.coverImage ? `${API_URL}${user.coverImage}` : DEFAULT_COVER;

  const joinDate = new Date(user.createdAt).toLocaleDateString("en-US", {
    month: "short",
    year: "numeric",
  });

  return (
    <Card
      sx={{
        height: "100%",
        display: "flex",
        flexDirection: "column",
        transition: "transform 0.2s, box-shadow 0.2s",
        "&:hover": {
          transform: "translateY(-4px)",
          boxShadow: 4,
        },
        overflow: "visible",
      }}
    >
      {/* Cover Image */}
      <Box sx={{ position: "relative" }}>
        <CardMedia
          component="img"
          height={120}
          image={coverSrc}
          alt={`${user.name}'s cover`}
          sx={{ objectFit: "cover", borderRadius: "12px 12px 0 0" }}
        />
        {/* Avatar overlapping cover */}
        <Avatar
          src={avatarSrc}
          alt={user.name}
          sx={{
            width: 64,
            height: 64,
            border: "3px solid white",
            position: "absolute",
            bottom: -32,
            left: 20,
            boxShadow: 2,
            fontSize: "1.5rem",
            fontWeight: 700,
            background: "linear-gradient(135deg, #6366F1, #EC4899)",
          }}
        >
          {user.name?.[0]?.toUpperCase()}
        </Avatar>
      </Box>

      <CardContent sx={{ pt: 5, pb: 2, flexGrow: 1 }}>
        {/* Role chip */}
        <Box sx={{ display: "flex", justifyContent: "flex-end", mb: 0.5 }}>
          <Chip
            label={user.role}
            size="small"
            color={user.role === "admin" ? "secondary" : "primary"}
            variant="outlined"
            sx={{ height: 22, fontSize: 11, fontWeight: 600 }}
          />
        </Box>

        {/* Name */}
        <Typography variant="h6" fontWeight={700} gutterBottom noWrap>
          {user.name}
        </Typography>

        {/* Email */}
        <Box sx={{ display: "flex", alignItems: "center", gap: 0.5, mb: 1 }}>
          <EmailIcon sx={{ fontSize: 14, color: "text.secondary" }} />
          <Typography
            variant="body2"
            color="text.secondary"
            noWrap
            title={user.email}
          >
            {user.email}
          </Typography>
        </Box>

        {/* Bio */}
        {user.bio && (
          <Typography
            variant="body2"
            color="text.secondary"
            sx={{
              display: "-webkit-box",
              WebkitLineClamp: 2,
              WebkitBoxOrient: "vertical",
              overflow: "hidden",
              mb: 1,
              lineHeight: 1.5,
            }}
          >
            {user.bio}
          </Typography>
        )}

        {/* Joined date */}
        <Box sx={{ display: "flex", alignItems: "center", gap: 0.5, mt: "auto" }}>
          <CalendarIcon sx={{ fontSize: 13, color: "text.disabled" }} />
          <Typography variant="caption" color="text.disabled">
            Joined {joinDate}
          </Typography>
        </Box>
      </CardContent>
    </Card>
  );
}

/**
 * Skeleton placeholder shown during loading.
 */
export function UserCardSkeleton() {
  return (
    <Card sx={{ height: "100%" }}>
      <Skeleton variant="rectangular" height={120} />
      <CardContent sx={{ pt: 5 }}>
        <Skeleton variant="text" width="30%" height={20} sx={{ mb: 1 }} />
        <Skeleton variant="text" width="70%" height={28} sx={{ mb: 0.5 }} />
        <Skeleton variant="text" width="90%" height={20} sx={{ mb: 1 }} />
        <Skeleton variant="text" width="100%" height={20} />
        <Skeleton variant="text" width="100%" height={20} />
      </CardContent>
    </Card>
  );
}
