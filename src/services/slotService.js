import api from "./api";

export const getAvailableSlots = (providerId, date) =>
  api.get(`/slots/${providerId}`, { params: { date } });
