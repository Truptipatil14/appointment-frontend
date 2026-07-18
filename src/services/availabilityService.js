import api from "./api";

export const getAllAvailability = () => api.get("/availability");
export const getAvailabilityByProvider = (providerId) =>
  api.get(`/availability/${providerId}`);
export const createAvailability = (payload) => api.post("/availability", payload);
export const updateAvailability = (id, payload) =>
  api.put(`/availability/${id}`, payload);
export const deleteAvailability = (id) => api.delete(`/availability/${id}`);
