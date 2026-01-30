import axios from "axios";


import axiosInstance from "./axiosInstance";

/**
 * Get all courses
 * GET /api/courses
 */
export const getAllCourses = () => {
  return axiosInstance.get("/courses");
};

/**
 * Get course by ID
 * GET /api/courses/{id}
 */
export const getCourseById = (courseId) => {
  return axiosInstance.get(`/courses/${courseId}`);
};

/**
 * Add new course (ADMIN)
 * POST /api/courses
 */
export const addCourse = (course) => {
  return axiosInstance.post("/courses", course);
};

/**
 * Update course (ADMIN)
 * PUT /api/courses/{id}
 */
export const updateCourse = (courseId, course) => {
  return axiosInstance.put(`/courses/${courseId}`, course);
};

/**
 * Delete course (ADMIN)
 * DELETE /api/courses/{id}
 */
export const deleteCourse = (courseId) => {
  return axiosInstance.delete(`/api/courses/${courseId}`);
};

// // Base URL of API Gateway
// const API_BASE_URL = "http://localhost:1234/api";

// export const getAllCourses = async () => {
//   try {
//     const response = await axios.get(`${API_BASE_URL}/courses`);
//     return response.data;
//   } catch (error) {
//     console.error("Error fetching courses:", error);
//     return [];
//   }
// };
