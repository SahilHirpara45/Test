"use client";

import {
  Card,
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

export default function UserCard({ user }) {
  const avatarSrc = user.avatar ? `${API_URL}${user.avatar}` : undefined;

  const joinDate = new Date(user.createdAt).toLocaleDateString("en-US", {
    month: "short",
    year: "numeric",
  });

  return (
    <Card variant="outlined" sx={{ height: "100%", display: "flex", flexDirection: "column" }}>
      <CardContent sx={{ flexGrow: 1 }}>
        <Box sx={{ display: "flex", alignItems: "center", gap: 2, mb: 2 }}>
          <Avatar src={avatarSrc} alt={user.name} sx={{ width: 48, height: 48 }}>
            {user.name?.[0]?.toUpperCase()}
          </Avatar>
          <Box sx={{ minWidth: 0, flexGrow: 1 }}>
            <Typography variant="subtitle1" fontWeight={700} noWrap>
              {user.name}
            </Typography>
            <Chip label={user.role} size="small" variant="outlined" sx={{ height: 20, fontSize: 11 }} />
          </Box>
        </Box>

        <Box sx={{ display: "flex", alignItems: "center", gap: 0.5, mb: 1 }}>
          <EmailIcon sx={{ fontSize: 14 }} />
          <Typography variant="body2" color="text.secondary" noWrap title={user.email}>
            {user.email}
          </Typography>
        </Box>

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
            }}
          >
            {user.bio}
          </Typography>
        )}

        <Box sx={{ display: "flex", alignItems: "center", gap: 0.5, mt: "auto" }}>
          <CalendarIcon sx={{ fontSize: 13 }} />
          <Typography variant="caption" color="text.secondary">
            Joined {joinDate}
          </Typography>
        </Box>
      </CardContent>
    </Card>
  );
}

export function UserCardSkeleton() {
  return (
    <Card variant="outlined" sx={{ height: "100%" }}>
      <CardContent>
        <Box sx={{ display: "flex", gap: 2, mb: 2 }}>
          <Skeleton variant="circular" width={48} height={48} />
          <Box sx={{ flexGrow: 1 }}>
            <Skeleton variant="text" width="60%" />
            <Skeleton variant="text" width="30%" />
          </Box>
        </Box>
        <Skeleton variant="text" width="90%" />
        <Skeleton variant="text" width="100%" />
        <Skeleton variant="text" width="40%" />
      </CardContent>
    </Card>
  );
}
