import * as Yup from "yup";

const SUPPORTED_IMAGE_FORMATS = ["image/jpeg", "image/jpg", "image/png", "image/webp"];
const MAX_FILE_SIZE = 5 * 1024 * 1024; // 5 MB

const imageFileSchema = (label = "Image") =>
  Yup.mixed()
    .nullable()
    .test("fileType", `${label} must be JPEG, PNG, or WebP`, (value) => {
      if (!value) return true; // optional
      return SUPPORTED_IMAGE_FORMATS.includes(value.type);
    })
    .test("fileSize", `${label} must be less than 5 MB`, (value) => {
      if (!value) return true;
      return value.size <= MAX_FILE_SIZE;
    });

export const registerSchema = Yup.object({
  name: Yup.string()
    .trim()
    .min(2, "Name must be at least 2 characters")
    .max(50, "Name cannot exceed 50 characters")
    .required("Name is required"),

  email: Yup.string()
    .email("Please enter a valid email address")
    .lowercase()
    .required("Email is required"),

  password: Yup.string()
    .min(6, "Password must be at least 6 characters")
    .matches(
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/,
      "Password must contain at least one uppercase letter, one lowercase letter, and one number"
    )
    .required("Password is required"),

  confirmPassword: Yup.string()
    .oneOf([Yup.ref("password")], "Passwords do not match")
    .required("Please confirm your password"),

  bio: Yup.string()
    .max(160, "Bio cannot exceed 160 characters")
    .optional(),

  avatar: imageFileSchema("Avatar"),
  coverImage: imageFileSchema("Cover image"),
});

export const loginSchema = Yup.object({
  email: Yup.string()
    .email("Please enter a valid email address")
    .required("Email is required"),

  password: Yup.string()
    .min(1, "Password is required")
    .required("Password is required"),
});
