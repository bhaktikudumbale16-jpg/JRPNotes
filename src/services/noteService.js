
import api from "./api";

// Get published notes
export const getNotes = async () => {
  const response = await api.get("/notes");
  return response.data;
};

// Get secure PDF URL for viewing or downloading
export const getNoteFile = async (id, download = false) => {
  const response = await api.get(`/notes/${id}/file`, {
    params: {
      download: download ? "true" : "false",
    },
  });

  return response.data;
};

// Upload PDF
export const uploadNote = async (formData) => {
  const response = await api.post("/notes/create", formData);
  return response.data;
};

// Delete note
export const deleteNote = async (id) => {
  const response = await api.delete(`/notes/${id}`);
  return response.data;
};
