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
  Tooltip,
} from "@mui/material";
import {
  Person as PersonIcon,
  Email as EmailIcon,
  Lock as LockIcon,
  Visibility,
  VisibilityOff,
  PhotoCamera as PhotoIcon,
  Image as ImageIcon,
  HowToReg as RegisterIcon,
  Close as CloseIcon,
  InfoOutlined as InfoIcon,
} from "@mui/icons-material";
import { registerUser } from "../../features/auth/authThunks";
import { selectAuthLoading, selectAuthError, clearError } from "../../features/auth/authSlice";
import { registerSchema } from "../../utils/validationSchemas";

const PasswordStrengthBar = ({ password }) => {
  const getStrength = () => {
    if (!password) return { value: 0, label: "", color: "error" };
    let score = 0;
    if (password.length >= 6) score++;
    if (password.length >= 10) score++;
    if (/[A-Z]/.test(password)) score++;
    if (/[0-9]/.test(password)) score++;
    if (/[^A-Za-z0-9]/.test(password)) score++;
    if (score <= 1) return { value: 20, label: "Weak", color: "error" };
    if (score === 2) return { value: 40, label: "Fair", color: "warning" };
    if (score === 3) return { value: 60, label: "Good", color: "info" };
    if (score === 4) return { value: 80, label: "Strong", color: "success" };
    return { value: 100, label: "Very Strong", color: "success" };
  };

  const { value, label, color } = getStrength();
  if (!password) return null;

  return (
    <Box sx={{ mt: 0.5, mb: 1 }}>
      <LinearProgress
        variant="determinate"
        value={value}
        color={color}
        sx={{ height: 4, borderRadius: 2 }}
      />
      <Typography variant="caption" color={`${color}.main`} fontWeight={600}>
        {label}
      </Typography>
    </Box>
  );
};

const ImageUploadField = ({ label, name, value, onChange, error, helperText, icon: Icon, accept }) => {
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
      <Typography variant="body2" fontWeight={600} gutterBottom color="text.secondary">
        {label}
      </Typography>
      <Box
        onClick={() => inputRef.current?.click()}
        sx={{
          position: "relative",
          border: "2px dashed",
          borderColor: error ? "error.main" : "divider",
          borderRadius: 3,
          p: 2,
          cursor: "pointer",
          display: "flex",
          alignItems: "center",
          gap: 2,
          transition: "border-color 0.2s, background-color 0.2s",
          "&:hover": {
            borderColor: "primary.main",
            backgroundColor: "action.hover",
          },
        }}
      >
        <input
          ref={inputRef}
          type="file"
          accept={accept || "image/jpeg,image/png,image/webp"}
          style={{ display: "none" }}
          onChange={handleChange}
        />

        {preview ? (
          <Box sx={{ position: "relative", flexShrink: 0 }}>
            <Avatar
              src={preview}
              variant={name === "coverImage" ? "rounded" : "circular"}
              sx={{
                width: name === "coverImage" ? 80 : 52,
                height: 52,
                objectFit: "cover",
              }}
            />
            <IconButton
              size="small"
              onClick={handleRemove}
              sx={{
                position: "absolute",
                top: -8,
                right: -8,
                bgcolor: "error.main",
                color: "white",
                width: 20,
                height: 20,
                "&:hover": { bgcolor: "error.dark" },
              }}
            >
              <CloseIcon sx={{ fontSize: 12 }} />
            </IconButton>
          </Box>
        ) : (
          <Box
            sx={{
              width: 52,
              height: 52,
              borderRadius: 2,
              bgcolor: "action.selected",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              flexShrink: 0,
            }}
          >
            <Icon sx={{ color: "text.disabled", fontSize: 24 }} />
          </Box>
        )}

        <Box sx={{ flexGrow: 1, minWidth: 0 }}>
          {value ? (
            <Typography variant="body2" fontWeight={600} noWrap>
              {value.name}
            </Typography>
          ) : (
            <Typography variant="body2" color="text.secondary">
              Click to upload
            </Typography>
          )}
          <Typography variant="caption" color="text.disabled">
            JPEG, PNG, WebP · Max 5 MB
          </Typography>
        </Box>
      </Box>
      {error && (
        <Typography variant="caption" color="error" sx={{ ml: 1.5, mt: 0.5, display: "block" }}>
          {helperText}
        </Typography>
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
    initialValues: {
      name: "",
      email: "",
      password: "",
      confirmPassword: "",
      bio: "",
      avatar: null,
      coverImage: null,
    },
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
    <Paper
      elevation={0}
      sx={{
        p: { xs: 3, sm: 5 },
        borderRadius: 4,
        border: "1px solid",
        borderColor: "divider",
        width: "100%",
        maxWidth: 520,
      }}
    >
      {/* Header */}
      <Box sx={{ textAlign: "center", mb: 4 }}>
        <Box
          sx={{
            width: 56,
            height: 56,
            borderRadius: "16px",
            background: "linear-gradient(135deg, #6366F1, #EC4899)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            mx: "auto",
            mb: 2,
          }}
        >
          <RegisterIcon sx={{ color: "white", fontSize: 28 }} />
        </Box>
        <Typography variant="h4" fontWeight={800} gutterBottom>
          Create account
        </Typography>
        <Typography variant="body2" color="text.secondary">
          Join us today — it only takes a minute
        </Typography>
      </Box>

      {/* Server error */}
      {serverError && (
        <Alert severity="error" sx={{ mb: 3, borderRadius: 2 }} onClose={() => dispatch(clearError())}>
          {serverError}
        </Alert>
      )}

      <Box component="form" onSubmit={formik.handleSubmit} noValidate>
        {/* Name */}
        <TextField
          fullWidth
          id="name"
          name="name"
          label="Full Name"
          autoComplete="name"
          autoFocus
          value={formik.values.name}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
          error={formik.touched.name && Boolean(formik.errors.name)}
          helperText={formik.touched.name && formik.errors.name}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <PersonIcon sx={{ color: "text.disabled", fontSize: 20 }} />
              </InputAdornment>
            ),
          }}
          sx={{ mb: 2.5 }}
        />

        {/* Email */}
        <TextField
          fullWidth
          id="email"
          name="email"
          label="Email Address"
          type="email"
          autoComplete="email"
          value={formik.values.email}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
          error={formik.touched.email && Boolean(formik.errors.email)}
          helperText={formik.touched.email && formik.errors.email}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <EmailIcon sx={{ color: "text.disabled", fontSize: 20 }} />
              </InputAdornment>
            ),
          }}
          sx={{ mb: 2.5 }}
        />

        {/* Password */}
        <TextField
          fullWidth
          id="password"
          name="password"
          label="Password"
          type={showPassword ? "text" : "password"}
          autoComplete="new-password"
          value={formik.values.password}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
          error={formik.touched.password && Boolean(formik.errors.password)}
          helperText={formik.touched.password && formik.errors.password}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <LockIcon sx={{ color: "text.disabled", fontSize: 20 }} />
              </InputAdornment>
            ),
            endAdornment: (
              <InputAdornment position="end">
                <IconButton
                  onClick={() => setShowPassword((p) => !p)}
                  edge="end"
                  size="small"
                >
                  {showPassword ? <VisibilityOff /> : <Visibility />}
                </IconButton>
              </InputAdornment>
            ),
          }}
          sx={{ mb: 0.5 }}
        />
        <PasswordStrengthBar password={formik.values.password} />

        {/* Confirm Password */}
        <TextField
          fullWidth
          id="confirmPassword"
          name="confirmPassword"
          label="Confirm Password"
          type={showConfirm ? "text" : "password"}
          autoComplete="new-password"
          value={formik.values.confirmPassword}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
          error={formik.touched.confirmPassword && Boolean(formik.errors.confirmPassword)}
          helperText={formik.touched.confirmPassword && formik.errors.confirmPassword}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <LockIcon sx={{ color: "text.disabled", fontSize: 20 }} />
              </InputAdornment>
            ),
            endAdornment: (
              <InputAdornment position="end">
                <IconButton
                  onClick={() => setShowConfirm((p) => !p)}
                  edge="end"
                  size="small"
                >
                  {showConfirm ? <VisibilityOff /> : <Visibility />}
                </IconButton>
              </InputAdornment>
            ),
          }}
          sx={{ mb: 2.5 }}
        />

        {/* Bio */}
        <TextField
          fullWidth
          id="bio"
          name="bio"
          label="Bio (optional)"
          multiline
          rows={2}
          value={formik.values.bio}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
          error={formik.touched.bio && Boolean(formik.errors.bio)}
          helperText={
            formik.touched.bio && formik.errors.bio
              ? formik.errors.bio
              : `${formik.values.bio.length}/160`
          }
          inputProps={{ maxLength: 160 }}
          sx={{ mb: 3 }}
        />

        {/* File uploads */}
        <Box sx={{ display: "flex", flexDirection: "column", gap: 2, mb: 3 }}>
          <ImageUploadField
            label="Profile Avatar"
            name="avatar"
            value={formik.values.avatar}
            onChange={(field, file) => formik.setFieldValue(field, file)}
            error={formik.touched.avatar && Boolean(formik.errors.avatar)}
            helperText={formik.errors.avatar}
            icon={PhotoIcon}
          />
          <ImageUploadField
            label="Cover Image"
            name="coverImage"
            value={formik.values.coverImage}
            onChange={(field, file) => formik.setFieldValue(field, file)}
            error={formik.touched.coverImage && Boolean(formik.errors.coverImage)}
            helperText={formik.errors.coverImage}
            icon={ImageIcon}
          />
        </Box>

        {/* Submit */}
        <Button
          type="submit"
          fullWidth
          variant="contained"
          size="large"
          disabled={isLoading || formik.isSubmitting}
          sx={{ py: 1.5, fontSize: "1rem" }}
        >
          {isLoading ? (
            <CircularProgress size={22} color="inherit" />
          ) : (
            "Create Account"
          )}
        </Button>
      </Box>

      <Divider sx={{ my: 3 }}>
        <Typography variant="caption" color="text.disabled">
          OR
        </Typography>
      </Divider>

      <Typography variant="body2" align="center" color="text.secondary">
        Already have an account?{" "}
        <Link
          href="/login"
          style={{
            color: "#6366F1",
            fontWeight: 600,
            textDecoration: "none",
          }}
        >
          Sign in
        </Link>
      </Typography>
    </Paper>
  );
}
