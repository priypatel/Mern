import API from "../api/axiosInstance";

export const taskService = {
  getAll: () => API.get("/tasks"),
  getOne: (id) => API.get(`/tasks/${id}`),
  create: (data) => API.post("/tasks", data),
  update: (id, data) => API.put(`/tasks/${id}`, data),
  remove: (id) => API.delete(`/tasks/${id}`),
};
