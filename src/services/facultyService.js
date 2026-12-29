
import api from "./api";

// Get logged-in faculty's assigned subjects
export const getMySubjects = async () => {
  const response = await api.get("/faculty/my-subjects");
  return response.data;
};
