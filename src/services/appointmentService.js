import api from "./api";

export const bookAppointment = (payload) => api.post("/appointments", payload);
export const getMyAppointments = () => api.get("/appointments/my");
export const getProviderAppointments = () => api.get("/appointments/provider");
export const cancelAppointment = (id) => api.put(`/appointments/${id}/cancel`);
export const updateAppointmentStatus = (id, status) =>
  api.put(`/appointments/${id}/status`, { status });
