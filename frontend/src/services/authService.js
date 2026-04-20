import api from "./api";

const authService = {
  /**
   * Register a new user.
   * @param {FormData} formData — includes name, email, password, bio, avatar, coverImage
   */
  register: async (formData) => {
    const response = await api.post("/api/auth/register", formData, {
      headers: { "Content-Type": "multipart/form-data" },
    });
    return response.data;
  },

  /**
   * Log in with email + password.
   * Backend sets the httpOnly JWT cookie.
   */
  login: async ({ email, password }) => {
    const response = await api.post("/api/auth/login", { email, password });
    return response.data;
  },

  /**
   * Log out — backend clears the JWT cookie.
   */
  logout: async () => {
    const response = await api.post("/api/auth/logout");
    return response.data;
  },

  /**
   * Fetch the currently authenticated user using the cookie.
   * Used for session rehydration on page load.
   */
  getMe: async () => {
    const response = await api.get("/api/auth/me");
    return response.data;
  },
};

export default authService;
