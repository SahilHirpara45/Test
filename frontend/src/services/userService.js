import api from "./api";

const userService = {
  getAllUsers: async (params = {}) => {
    const response = await api.get("/api/users", { params });
    return response.data;
  },

  getUserById: async (id) => {
    const response = await api.get(`/api/users/${id}`);
    return response.data;
  },
};

export default userService;
