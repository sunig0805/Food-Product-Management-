import axios from "axios";

// Base URL for backend
const API_URL = "http://localhost:8080/api/";

// Auth API
export const login = (credentials) => axios.post(API_URL + "auth/login", credentials);

// User CRUD APIs
export const getUsers = () => axios.get(API_URL + "users");
export const createUser = (user) => axios.post(API_URL + "users", user);
export const updateUser = (id, user) => axios.put(API_URL + `users/${id}`, user);
export const deleteUser = (id) => axios.delete(API_URL + `users/${id}`);
