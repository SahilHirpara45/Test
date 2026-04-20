import User from "../models/user.model.js";
import ApiError from "../utils/ApiError.js";
import ApiResponse from "../utils/ApiResponse.js";
import asyncHandler from "../utils/asyncHandler.js";
import generateTokenAndSetCookie from "../utils/generateToken.js";

/**
 * Build the public URL path for an uploaded file.
 * Returns null if no file is provided.
 */
const getFileUrl = (req, file) => {
  if (!file) return null;
  const relativePath = file.path
    .replace(/\\/g, "/")
    .split("uploads/")[1];
  return `/uploads/${relativePath}`;
};

// ─── Register ────────────────────────────────────────────────────────────────

const register = asyncHandler(async (req, res) => {
  const { name, email, password, bio } = req.body;

  if (!name || !email || !password) {
    throw new ApiError(400, "Name, email and password are required.");
  }

  const existingUser = await User.findOne({ email: email.toLowerCase() });
  if (existingUser) {
    throw new ApiError(409, "An account with this email already exists.");
  }

  const avatarFile = req.files?.avatar?.[0];
  const coverFile = req.files?.coverImage?.[0];

  const user = await User.create({
    name: name.trim(),
    email: email.toLowerCase().trim(),
    password,
    bio: bio?.trim() || "",
    avatar: getFileUrl(req, avatarFile),
    coverImage: getFileUrl(req, coverFile),
  });

  generateTokenAndSetCookie(res, user._id);

  res.status(201).json(
    new ApiResponse(
      201,
      {
        user: {
          _id: user._id,
          name: user.name,
          email: user.email,
          avatar: user.avatar,
          coverImage: user.coverImage,
          bio: user.bio,
          role: user.role,
          createdAt: user.createdAt,
        },
      },
      "Account created successfully."
    )
  );
});

// ─── Login ────────────────────────────────────────────────────────────────────

const login = asyncHandler(async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    throw new ApiError(400, "Email and password are required.");
  }

  // Explicitly select password (excluded by default in the schema)
  const user = await User.findOne({ email: email.toLowerCase() }).select(
    "+password"
  );

  if (!user || !(await user.comparePassword(password))) {
    throw new ApiError(401, "Invalid email or password.");
  }

  generateTokenAndSetCookie(res, user._id);

  res.status(200).json(
    new ApiResponse(
      200,
      {
        user: {
          _id: user._id,
          name: user.name,
          email: user.email,
          avatar: user.avatar,
          coverImage: user.coverImage,
          bio: user.bio,
          role: user.role,
          createdAt: user.createdAt,
        },
      },
      "Logged in successfully."
    )
  );
});

// ─── Logout ───────────────────────────────────────────────────────────────────

const logout = asyncHandler(async (_req, res) => {
  res.clearCookie("jwt", {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: process.env.NODE_ENV === "production" ? "strict" : "lax",
  });

  res
    .status(200)
    .json(new ApiResponse(200, {}, "Logged out successfully."));
});

// ─── Get Current User ─────────────────────────────────────────────────────────

const getMe = asyncHandler(async (req, res) => {
  // req.user is attached by the `protect` middleware
  const user = req.user;

  res.status(200).json(
    new ApiResponse(
      200,
      {
        user: {
          _id: user._id,
          name: user.name,
          email: user.email,
          avatar: user.avatar,
          coverImage: user.coverImage,
          bio: user.bio,
          role: user.role,
          createdAt: user.createdAt,
        },
      },
      "User profile fetched successfully."
    )
  );
});

export { register, login, logout, getMe };
