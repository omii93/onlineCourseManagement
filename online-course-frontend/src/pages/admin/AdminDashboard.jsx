import { useNavigate } from "react-router-dom";
import { useEffect } from "react";

const AdminDashboard = () => {
  const navigate = useNavigate();

  // Check if logged-in user is ADMIN
  useEffect(() => {
    const user = JSON.parse(localStorage.getItem("user"));
    if (!user || user.role !== "ADMIN") {
      alert("Access denied! Admins only.");
      navigate("/login");
    }
  }, [navigate]);

  return (
    <div className="container mt-5">
      <h2 className="mb-4 text-center">Admin Dashboard</h2>

      <div className="row text-center">
        <div className="col-md-4 mb-3">
          <div className="card p-4 h-100">
            <h5>Manage Courses</h5>
            <p>Add, Edit, or Delete courses.</p>
            <button
              className="btn btn-primary"
              onClick={() => navigate("/admin/manage-courses")}
            >
              Go
            </button>
          </div>
        </div>

        <div className="col-md-4 mb-3">
          <div className="card p-4 h-100">
            <h5>Add New Course</h5>
            <p>Create a new course for students.</p>
            <button
              className="btn btn-success"
              onClick={() => navigate("/admin/add-course")}
            >
              Go
            </button>
          </div>
        </div>

        <div className="col-md-4 mb-3">
          <div className="card p-4 h-100">
            <h5>View Enrollments</h5>
            <p>Check which users enrolled in courses.</p>
            <button
              className="btn btn-warning"
              onClick={() => navigate("/admin/enrollments")}
            >
              Go
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
