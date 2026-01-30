/**
 * Auth helper functions
 * For managing user login state and role
 */

/**
 * Save user info to localStorage after login
 * @param {Object} user - { userId, name, email, role }
 */
export const setUser = (user) => {
  if (user) {
    localStorage.setItem("user", JSON.stringify(user));
  }
};

/**
 * Get logged-in user from localStorage
 * @returns {Object|null} user
 */
export const getUser = () => {
  try {
    const user = localStorage.getItem("user");
    return user ? JSON.parse(user) : null;
  } catch (e) {
    console.error("Invalid user in localStorage", e);
    return null;
  }
};

/**
 * Check if user is logged-in
 * @returns {boolean}
 */
export const isLoggedIn = () => {
  return !!getUser();
};

/**
 * Check if logged-in user is Admin
 * @returns {boolean}
 */
export const isAdmin = () => {
  const user = getUser();
  return user?.role === "ADMIN";
};

/**
 * Check if logged-in user is Student
 * @returns {boolean}
 */
export const isStudent = () => {
  const user = getUser();
  return user?.role === "USER";
};

/**
 * Logout user
 * @param {Function} setUser - optional App state setter
 */
export const logout = (setUser) => {
  localStorage.removeItem("user");
  if (setUser) setUser(null); // Clear App state if passed
};
