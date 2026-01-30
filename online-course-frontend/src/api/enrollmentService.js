import axiosInstance from "./axiosInstance";

/**
 * Enroll user into a course
 * POST /enroll
 */
export const enrollCourse = (userId, courseId) => {
  return axiosInstance.post("/enroll", {
    userId: userId,
    courseId: courseId
  });
};

/**
 * Get enrolled courses of a user
 * GET /enroll/user/{userId}
 */
export const getUserEnrollments = (userId) => {
  return axiosInstance.get(`/enroll/user/${userId}`);
};
