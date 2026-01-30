// src/api/userService.js
import axiosInstance from "./axiosInstance";

/**
 * Register new user
 * POST /users/register
 * payload = { username, password, role }
 */
export const registerUser = (userData) => {
  return axiosInstance.post("/users", userData);
};

/**
 * Login user
 * POST /users/login
 * payload = { username, password }
 */
export const loginUser = (credentials) => {
  return axiosInstance.post("/users/login", credentials);
};

/**
 * Get user by ID
 * GET /users/{id}
 */
export const getUserById = (userId) => {
  return axiosInstance.get(`/users/${userId}`);
};


// GET all users (Admin only)
export const getAllUsers = () => {
  return axiosInstance.get("/users");
};

// DELETE user (Admin only)
export const deleteUser = (userId) => {
  return axiosInstance.delete(`/users/${userId}`);
};
