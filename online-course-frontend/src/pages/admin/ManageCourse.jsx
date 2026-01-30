import { useEffect, useState } from "react";
import { getAllCourses, deleteCourse } from "../../api/courseService";
import Loader from "../../components/common/Loader";
import ErrorMessage from "../../components/common/ErrorMessage";
import { useNavigate } from "react-router-dom";

const ManageCourses = () => {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const navigate = useNavigate();

  // Check admin role
  useEffect(() => {
    const user = JSON.parse(localStorage.getItem("user"));
    if (!user || user.role !== "ADMIN") {
      alert("Access denied! Admins only.");
      navigate("/login");
    }
  }, [navigate]);

  // Fetch all courses
  const fetchCourses = async () => {
    setLoading(true);
    setError("");
    try {
      const response = await getAllCourses();
      setCourses(response.data);
    } catch (err) {
      console.error(err);
      setError("Failed to load courses.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCourses();
  }, []);

  // Delete course
  const handleDelete = async (courseId) => {
    if (!window.confirm("Are you sure you want to delete this course?")) return;

    try {
      await deleteCourse(courseId);
      alert("Course deleted successfully!");
      fetchCourses(); // refresh list
    } catch (err) {
      console.error(err);
      alert("Failed to delete course.");
    }
  };

  return (
    <div className="container mt-5">
      <h2 className="mb-4 text-center">Manage Courses</h2>

      {loading && <Loader />}
      {error && <ErrorMessage message={error} />}

      {!loading && courses.length === 0 && (
        <p className="text-center">No courses found.</p>
      )}

      {!loading && courses.length > 0 && (
        <table className="table table-bordered table-striped">
          <thead className="table-dark">
            <tr>
              <th>Course Name</th>
              <th>Instructor</th>
              <th>Price</th>
              <th>Duration</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {courses.map((course) => (
              <tr key={course.courseId}>
                <td>{course.courseName}</td>
                <td>{course.instructorName}</td>
                <td>${course.price}</td>
                <td>{course.duration}</td>
                <td>
                  <button
                    className="btn btn-warning me-2"
                    onClick={() => navigate(`/admin/edit-course/${course.courseId}`)}
                  >
                    Edit
                  </button>
                  <button
                    className="btn btn-danger"
                    onClick={() => handleDelete(course.courseId)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default ManageCourses;
