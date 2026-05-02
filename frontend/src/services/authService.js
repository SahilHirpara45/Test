import api from "./api";

const authService = {
  register: async (formData) => {
    const response = await api.post("/api/auth/register", formData, {
      headers: { "Content-Type": "multipart/form-data" },
    });
    return response.data;
  },

  login: async ({ email, password }) => {
    const response = await api.post("/api/auth/login", { email, password });
    return response.data;
  },

  logout: async () => {
    const response = await api.post("/api/auth/logout");
    return response.data;
  },

  getMe: async () => {
    const response = await api.get("/api/auth/me");
    return response.data;
  },
};

export default authService;
