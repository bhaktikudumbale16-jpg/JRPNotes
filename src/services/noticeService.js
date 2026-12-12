
import api from "./api";

export const getNotices = async () => {
  const response = await api.get("/notices");
  return response.data;
};

export const createNotice = async (notice) => {
  const response = await api.post("/notices", notice);
  return response.data;
};

export const deleteNotice = async (id) => {
  const response = await api.delete(`/notices/${id}`);
  return response.data;
};
