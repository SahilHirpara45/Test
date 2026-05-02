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
      }}
    >
      <CircularProgress size={48} thickness={4} />
      <Typography variant="body1" fontWeight={500}>
        {message}
      </Typography>
    </Box>
  );
}
