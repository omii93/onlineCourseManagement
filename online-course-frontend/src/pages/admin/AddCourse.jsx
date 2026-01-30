import { useState, useEffect } from "react";
import { addCourse } from "../../api/courseService";
import Loader from "../../components/common/Loader";
import ErrorMessage from "../../components/common/ErrorMessage";
import { useNavigate } from "react-router-dom";

const AddCourse = () => {
  const [course, setCourse] = useState({
    courseName: "",
    description: "",
    price: "",
    duration: "",
    instructorName: "",
  });

  const [loading, setLoading] = useState(false);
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

  const handleChange = (e) => {
    setCourse({ ...course, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      await addCourse(course); //calling API 
      alert("Course added successfully!");
      navigate("/admin/manage-courses");
    } catch (err) {
      console.error(err);
      setError(err.response?.data?.message || "Failed to add course.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="row justify-content-center mt-5">
      <div className="col-md-8">
        <h2 className="mb-4 text-center">Add New Course</h2>

        {loading && <Loader />}
        {error && <ErrorMessage message={error} />}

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
              placeholder="e.g. 3 months"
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
            Add Course
          </button>
        </form>
      </div>
    </div>
  );
};

export default AddCourse;
