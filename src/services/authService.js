
import api from "./api";

export const loginAdmin = async (credentials) => {
  const response = await api.post("/auth/login", credentials);

  if (response.data.token) {
    localStorage.setItem("token", response.data.token);
  }

  return response.data;
};

export const logoutAdmin = () => {
  localStorage.removeItem("token");
};

export const isAuthenticated = () => {
  return Boolean(localStorage.getItem("token"));
};
