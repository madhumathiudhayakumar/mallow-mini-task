import axiosClient from "../Api/axiosClient";

const userService = {
  getUser: (page) => axiosClient.get(`/users?page=${page}`),

  createUser: (data) => axiosClient.post("/users", data),

  updateUser: (id, data) => axiosClient.patch(`/users/${id}`, data),

  deleteUser: (id) => axiosClient.delete(`/users/${id}`),
};

export default userService;
