import { createAsyncThunk } from "@reduxjs/toolkit";
import userService from "../../services/userService";

/**
 * Fetch all users with optional pagination and search parameters.
 * @param {{ page?: number, limit?: number, search?: string }} params
 */
export const fetchAllUsers = createAsyncThunk(
  "users/fetchAll",
  async (params = {}, { rejectWithValue }) => {
    try {
      const data = await userService.getAllUsers(params);
      return data.data; // { users, pagination }
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);
