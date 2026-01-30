import { useEffect, useState } from "react";
import { getAllCourses } from "../../api/courseService";
import { useNavigate } from "react-router-dom";
import CourseCard from "../../components/course/CourseCard";
import Loader from "../../components/common/Loader";
import ErrorMessage from "../../components/common/ErrorMessage";

const Home = () => {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Fetch all courses from backend
  useEffect(() => {
    fetchCourses();
  }, []);

  const navigate = useNavigate();

  const handleViewDetails = (id) => {
    navigate(`/courses/${id}`);
  };

  const fetchCourses = async () => {
    try {
      const response = await getAllCourses();
      setCourses(response.data);
    } catch (err) {
      setError("Failed to load courses. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className=" p-5">
      <h2 className="mb-4 text-center ">Available Courses</h2>

      {/* Loader */}
      {loading && <Loader />}

      {/* Error */}
      {error && <ErrorMessage message={error} />}

      {/* Courses */}
      <div className="row mt-5 ">
        {!loading && courses.length === 0 && (
          <p className="text-center">No courses available.</p>
        )}

        {courses.map((course) => (
          <div className="col-md-4 mb-4" key={course.courseId}>
            <CourseCard course={course} onViewDetails={handleViewDetails} />
          </div>
        ))}
      </div>
    </div>
  );
};

export default Home;
