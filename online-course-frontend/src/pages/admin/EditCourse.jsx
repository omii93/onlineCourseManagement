import { useState, useEffect } from "react";
import { getCourseById, updateCourse } from "../../api/courseService";
import Loader from "../../components/common/Loader";
import ErrorMessage from "../../components/common/ErrorMessage";
import { useNavigate, useParams } from "react-router-dom";

const EditCourse = () => {
  const { courseId } = useParams(); // URL param
  const [course, setCourse] = useState({
    courseName: "",
    description: "",
    price: "",
    duration: "",
    instructorName: "",
  });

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

  // Fetch course data by ID
  const fetchCourse = async () => {
    setLoading(true);
    setError("");
    try {
      const response = await getCourseById(courseId);
      setCourse(response.data);
    } catch (err) {
      console.error(err);
      setError("Failed to load course data.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCourse();
  }, [courseId]);

  // Handle input change
  const handleChange = (e) => {
    setCourse({ ...course, [e.target.name]: e.target.value });
  };

  // Handle form submit
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      await updateCourse(courseId, course);
      alert("Course updated successfully!");
      navigate("/admin/manage-courses");
    } catch (err) {
      console.error(err);
      setError(err.response?.data?.message || "Failed to update course.");
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <Loader />;
  if (error) return <ErrorMessage message={error} />;

  return (
    <div className="row justify-content-center mt-5">
      <div className="col-md-8">
        <h2 className="mb-4 text-center">Edit Course</h2>

        <form onSubmit={handleSubmit}>
          {/* Course Name */}
          <div className="mb-3">
            <label className="form-label">Course Name</label>
            <input
              type="text"
              className="form-control"
              name="courseName"
              value={course.courseName}
              onChange={handleChange}
              required
            />
          </div>

          {/* Description */}
          <div className="mb-3">
            <label className="form-label">Description</label>
            <textarea
              className="form-control"
              name="description"
              value={course.description}
              onChange={handleChange}
              required
            ></textarea>
          </div>

          {/* Price */}
          <div className="mb-3">
            <label className="form-label">Price ($)</label>
            <input
              type="number"
              className="form-control"
              name="price"
              value={course.price}
              onChange={handleChange}
              required
            />
          </div>

          {/* Duration */}
          <div className="mb-3">
            <label className="form-label">Duration</label>
            <input
              type="text"
              className="form-control"
              name="duration"
              value={course.duration}
              onChange={handleChange}
              required
            />
          </div>

          {/* Instructor Name */}
          <div className="mb-3">
            <label className="form-label">Instructor Name</label>
            <input
              type="text"
              className="form-control"
              name="instructorName"
              value={course.instructorName}
              onChange={handleChange}
              required
            />
          </div>

          <button type="submit" className="btn btn-success w-100">
            Update Course
          </button>
        </form>
      </div>
    </div>
  );
};

export default EditCourse;
