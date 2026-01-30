import { Navigate } from "react-router-dom";
import { getUser } from "./auth";

const ProtectedRoute = ({ children, role }) => {
  const user = getUser();

  console.log("🛡 ProtectedRoute user =", user);

  // 1️ Login check
  if (!user) {
    return <Navigate to="/login" replace />;
  }

  // 2️ Role check
  if (role && user.role !== role) {
    return <Navigate to="/" replace />;
  }

  // 3️ Access allowed
  return children;
};

export default ProtectedRoute;
