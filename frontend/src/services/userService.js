import api from "./api";

const userService = {
  /**
   * Fetch a paginated + searchable list of all users.
   * @param {{ page?: number, limit?: number, search?: string }} params
   */
  getAllUsers: async (params = {}) => {
    const response = await api.get("/api/users", { params });
    return response.data;
  },

  /**
   * Fetch a single user by their ID.
   */
  getUserById: async (id) => {
    const response = await api.get(`/api/users/${id}`);
    return response.data;
  },
};

export default userService;
