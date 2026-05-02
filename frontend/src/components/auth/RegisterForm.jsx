"use client";

import { useState, useRef } from "react";
import { useFormik } from "formik";
import { useDispatch, useSelector } from "react-redux";
import { useRouter } from "next/navigation";
import Link from "next/link";
import {
  Box,
  TextField,
  Button,
  Typography,
  Alert,
  InputAdornment,
  IconButton,
  CircularProgress,
  Paper,
  Avatar,
  Divider,
  LinearProgress,
} from "@mui/material";
import {
  Visibility,
  VisibilityOff,
  PhotoCamera as PhotoIcon,
  Image as ImageIcon,
  Close as CloseIcon,
} from "@mui/icons-material";
import { registerUser } from "../../features/auth/authThunks";
import { selectAuthLoading, selectAuthError, clearError } from "../../features/auth/authSlice";
import { registerSchema } from "../../utils/validationSchemas";

const PasswordStrengthBar = ({ password }) => {
  const getStrength = () => {
    if (!password) return { value: 0, label: "" };
    let score = 0;
    if (password.length >= 6) score++;
    if (password.length >= 10) score++;
    if (/[A-Z]/.test(password)) score++;
    if (/[0-9]/.test(password)) score++;
    if (/[^A-Za-z0-9]/.test(password)) score++;
    if (score <= 1) return { value: 20, label: "Weak" };
    if (score === 2) return { value: 40, label: "Fair" };
    if (score === 3) return { value: 60, label: "Good" };
    if (score === 4) return { value: 80, label: "Strong" };
    return { value: 100, label: "Very Strong" };
  };

  const { value, label } = getStrength();
  if (!password) return null;

  return (
    <Box sx={{ mt: 0.5, mb: 1 }}>
      <LinearProgress variant="determinate" value={value} sx={{ height: 4 }} />
      <Typography variant="caption">{label}</Typography>
    </Box>
  );
};

const ImageUploadField = ({ label, name, value, onChange, error, helperText, icon: Icon }) => {
  const inputRef = useRef(null);
  const [preview, setPreview] = useState(null);

  const handleChange = (e) => {
    const file = e.currentTarget.files?.[0];
    if (file) {
      onChange(name, file);
      setPreview(URL.createObjectURL(file));
    }
  };

  const handleRemove = (e) => {
    e.stopPropagation();
    onChange(name, null);
    setPreview(null);
    if (inputRef.current) inputRef.current.value = "";
  };

  return (
    <Box>
      <Typography variant="body2" fontWeight={600} gutterBottom>{label}</Typography>
      <Box
        onClick={() => inputRef.current?.click()}
        sx={{
          border: "1px dashed",
          borderColor: error ? "error.main" : "divider",
          p: 2,
          cursor: "pointer",
          display: "flex",
          alignItems: "center",
          gap: 2,
          "&:hover": { borderColor: "text.primary" },
        }}
      >
        <input
          ref={inputRef}
          type="file"
          accept="image/jpeg,image/png,image/webp"
          style={{ display: "none" }}
          onChange={handleChange}
        />

        {preview ? (
          <Box sx={{ position: "relative", flexShrink: 0 }}>
            <Avatar
              src={preview}
              variant={name === "coverImage" ? "rounded" : "circular"}
              sx={{ width: name === "coverImage" ? 80 : 48, height: 48 }}
            />
            <IconButton
              size="small"
              onClick={handleRemove}
              sx={{ position: "absolute", top: -8, right: -8, width: 20, height: 20 }}
            >
              <CloseIcon sx={{ fontSize: 12 }} />
            </IconButton>
          </Box>
        ) : (
          <Icon sx={{ fontSize: 24 }} />
        )}

        <Box sx={{ flexGrow: 1, minWidth: 0 }}>
          {value ? (
            <Typography variant="body2" fontWeight={600} noWrap>{value.name}</Typography>
          ) : (
            <Typography variant="body2" color="text.secondary">Click to upload</Typography>
          )}
          <Typography variant="caption" color="text.secondary">JPEG, PNG, WebP · Max 5 MB</Typography>
        </Box>
      </Box>
      {error && (
        <Typography variant="caption" color="error" sx={{ ml: 0.5, mt: 0.5, display: "block" }}>{helperText}</Typography>
      )}
    </Box>
  );
};

export default function RegisterForm() {
  const dispatch = useDispatch();
  const router = useRouter();
  const isLoading = useSelector(selectAuthLoading);
  const serverError = useSelector(selectAuthError);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  const formik = useFormik({
    initialValues: { name: "", email: "", password: "", confirmPassword: "", bio: "", avatar: null, coverImage: null },
    validationSchema: registerSchema,
    onSubmit: async (values) => {
      dispatch(clearError());
      const formData = new FormData();
      formData.append("name", values.name.trim());
      formData.append("email", values.email.toLowerCase().trim());
      formData.append("password", values.password);
      if (values.bio) formData.append("bio", values.bio.trim());
      if (values.avatar) formData.append("avatar", values.avatar);
      if (values.coverImage) formData.append("coverImage", values.coverImage);
      const result = await dispatch(registerUser(formData));
      if (registerUser.fulfilled.match(result)) {
        router.push("/dashboard");
      }
    },
  });

  return (
    <Paper variant="outlined" sx={{ p: { xs: 3, sm: 4 }, width: "100%", maxWidth: 500 }}>
      <Typography variant="h5" fontWeight={700} gutterBottom>Create Account</Typography>
      <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
        Fill in the details below to register.
      </Typography>

      {serverError && (
        <Alert severity="error" sx={{ mb: 2 }} onClose={() => dispatch(clearError())}>{serverError}</Alert>
      )}

      <Box component="form" onSubmit={formik.handleSubmit} noValidate>
        <TextField
          fullWidth id="name" name="name" label="Full Name" autoComplete="name" autoFocus
          value={formik.values.name} onChange={formik.handleChange} onBlur={formik.handleBlur}
          error={formik.touched.name && Boolean(formik.errors.name)}
          helperText={formik.touched.name && formik.errors.name}
          sx={{ mb: 2 }}
        />

        <TextField
          fullWidth id="email" name="email" label="Email Address" type="email" autoComplete="email"
          value={formik.values.email} onChange={formik.handleChange} onBlur={formik.handleBlur}
          error={formik.touched.email && Boolean(formik.errors.email)}
          helperText={formik.touched.email && formik.errors.email}
          sx={{ mb: 2 }}
        />

        <TextField
          fullWidth id="password" name="password" label="Password"
          type={showPassword ? "text" : "password"} autoComplete="new-password"
          value={formik.values.password} onChange={formik.handleChange} onBlur={formik.handleBlur}
          error={formik.touched.password && Boolean(formik.errors.password)}
          helperText={formik.touched.password && formik.errors.password}
          InputProps={{
            endAdornment: (
              <InputAdornment position="end">
                <IconButton onClick={() => setShowPassword((p) => !p)} edge="end" size="small">
                  {showPassword ? <VisibilityOff /> : <Visibility />}
                </IconButton>
              </InputAdornment>
            ),
          }}
          sx={{ mb: 0.5 }}
        />
        <PasswordStrengthBar password={formik.values.password} />

        <TextField
          fullWidth id="confirmPassword" name="confirmPassword" label="Confirm Password"
          type={showConfirm ? "text" : "password"} autoComplete="new-password"
          value={formik.values.confirmPassword} onChange={formik.handleChange} onBlur={formik.handleBlur}
          error={formik.touched.confirmPassword && Boolean(formik.errors.confirmPassword)}
          helperText={formik.touched.confirmPassword && formik.errors.confirmPassword}
          InputProps={{
            endAdornment: (
              <InputAdornment position="end">
                <IconButton onClick={() => setShowConfirm((p) => !p)} edge="end" size="small">
                  {showConfirm ? <VisibilityOff /> : <Visibility />}
                </IconButton>
              </InputAdornment>
            ),
          }}
          sx={{ mb: 2 }}
        />

        <TextField
          fullWidth id="bio" name="bio" label="Bio (optional)" multiline rows={2}
          value={formik.values.bio} onChange={formik.handleChange} onBlur={formik.handleBlur}
          error={formik.touched.bio && Boolean(formik.errors.bio)}
          helperText={formik.touched.bio && formik.errors.bio ? formik.errors.bio : `${formik.values.bio.length}/160`}
          inputProps={{ maxLength: 160 }}
          sx={{ mb: 2 }}
        />

        <Box sx={{ display: "flex", flexDirection: "column", gap: 2, mb: 3 }}>
          <ImageUploadField label="Profile Avatar" name="avatar" value={formik.values.avatar}
            onChange={(field, file) => formik.setFieldValue(field, file)}
            error={formik.touched.avatar && Boolean(formik.errors.avatar)}
            helperText={formik.errors.avatar} icon={PhotoIcon} />
          <ImageUploadField label="Cover Image" name="coverImage" value={formik.values.coverImage}
            onChange={(field, file) => formik.setFieldValue(field, file)}
            error={formik.touched.coverImage && Boolean(formik.errors.coverImage)}
            helperText={formik.errors.coverImage} icon={ImageIcon} />
        </Box>

        <Button type="submit" fullWidth variant="contained" size="large"
          disabled={isLoading || formik.isSubmitting}>
          {isLoading ? <CircularProgress size={22} color="inherit" /> : "Create Account"}
        </Button>
      </Box>

      <Divider sx={{ my: 3 }} />

      <Typography variant="body2" align="center">
        Already have an account?{" "}
        <Link href="/login" style={{ textDecoration: "underline" }}>Sign in</Link>
      </Typography>
    </Paper>
  );
}
