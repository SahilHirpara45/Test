"use client";

import { Box, CircularProgress, Typography } from "@mui/material";

export default function PageLoader({ message = "Loading..." }) {
  return (
    <Box
      sx={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: 2,
        background: "linear-gradient(135deg, #EEF2FF 0%, #F5F3FF 100%)",
      }}
    >
      <CircularProgress size={48} thickness={4} />
      <Typography variant="body1" color="text.secondary" fontWeight={500}>
        {message}
      </Typography>
    </Box>
  );
}
