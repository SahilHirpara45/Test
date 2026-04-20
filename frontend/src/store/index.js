import { configureStore } from "@reduxjs/toolkit";
import authReducer from "../features/auth/authSlice";
import usersReducer from "../features/users/usersSlice";

export const makeStore = () =>
  configureStore({
    reducer: {
      auth: authReducer,
      users: usersReducer,
    },
    middleware: (getDefaultMiddleware) =>
      getDefaultMiddleware({
        serializableCheck: {
          // Ignore FormData in action payloads (register thunk)
          ignoredActionPaths: ["payload.formData"],
        },
      }),
    devTools: process.env.NODE_ENV !== "production",
  });

// Inferred types (optional, useful for JS projects with JSDoc)
export default makeStore;
