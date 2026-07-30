import api from "../api/axios";

export const getTasks = (params) => api.get("/tasks/", { params });
export const createTask = (task) => api.post("/tasks/", task);
export const updateTask = (id, task) => api.patch(`/tasks/${id}/`, task);
export const deleteTask = (id) => api.delete(`/tasks/${id}/`);
export const login = (credentials) => api.post("/auth/login/", credentials);
export const register = (details) => api.post("/auth/register/", details);
export const getProfile = () => api.get("/auth/profile/");
