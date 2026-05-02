import { createAsyncThunk } from "@reduxjs/toolkit";
import userService from "../../services/userService";

export const fetchAllUsers = createAsyncThunk(
  "users/fetchAll",
  async (params = {}, { rejectWithValue }) => {
    try {
      const data = await userService.getAllUsers(params);
      return data.data;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);
