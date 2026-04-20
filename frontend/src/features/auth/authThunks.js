import { createAsyncThunk } from "@reduxjs/toolkit";
import authService from "../../services/authService";

/**
 * Register a new user with profile images.
 * Receives a FormData object from the register form.
 */
export const registerUser = createAsyncThunk(
  "auth/register",
  async (formData, { rejectWithValue }) => {
    try {
      const data = await authService.register(formData);
      return data.data.user;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

/**
 * Log in with credentials. Backend sets httpOnly cookie.
 */
export const loginUser = createAsyncThunk(
  "auth/login",
  async (credentials, { rejectWithValue }) => {
    try {
      const data = await authService.login(credentials);
      return data.data.user;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

/**
 * Log out. Backend clears the JWT cookie.
 */
export const logoutUser = createAsyncThunk(
  "auth/logout",
  async (_, { rejectWithValue }) => {
    try {
      await authService.logout();
      return null;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

/**
 * Rehydrate session on page load by verifying the httpOnly cookie.
 * Silently fails if the user is not authenticated.
 */
export const fetchMe = createAsyncThunk(
  "auth/fetchMe",
  async (_, { rejectWithValue }) => {
    try {
      const data = await authService.getMe();
      return data.data.user;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);
