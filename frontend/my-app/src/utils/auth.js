import jwt_decode from "jwt-decode";

export const getToken = () => localStorage.getItem("token");

export const getUserRole = () => {
  const token = getToken();
  if (!token) return null;
  const decoded = jwt_decode(token);
  return decoded.role; // e.g., "ADMIN" or "USER"
};

export const isLoggedIn = () => !!getToken();
