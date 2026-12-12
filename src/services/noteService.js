
import api from "./api";

export const getNotes = async () => {
  const response = await api.get("/notes");
  return response.data;
};

export const getNoteById = async (id) => {
  const response = await api.get(`/notes/${id}`);
  return response.data;
};

export const uploadNote = async (formData) => {
  const response = await api.post("/notes", formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });

  return response.data;
};

export const deleteNote = async (id) => {
  const response = await api.delete(`/notes/${id}`);
  return response.data;
};
