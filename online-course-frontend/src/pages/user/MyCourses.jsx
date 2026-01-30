// src/pages/course/MyCourses.jsx
import { useEffect, useState, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { getUserEnrollments } from "../../api/enrollmentService";
import { getCourseById } from "../../api/courseService";
import Loader from "../../components/common/Loader";
import ErrorMessage from "../../components/common/ErrorMessage";
import CourseCard from "../../components/course/CourseCard";

const MyCourses = () => {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user"));

  const fetchedRef = useRef(false); //  prevents duplicate API calls in StrictMode

  useEffect(() => {
    if (fetchedRef.current) return; // already fetched
    fetchedRef.current = true;

    if (!user) {
      navigate("/login");
      return;
    }

    const fetchMyCourses = async () => {
      try {
        // 1️⃣ Get user enrollments
        const enrollRes = await getUserEnrollments(user.userId);
        const enrollments = enrollRes.data;

        if (!enrollments || enrollments.length === 0) {
          setCourses([]);
          return;
        }

        // 2️⃣ Extract unique courseIds
        const uniqueCourseIds = [
          ...new Set(enrollments.map(e => e.courseId))
        ];

        // 3️⃣ Fetch course details for each courseId
        const coursePromises = uniqueCourseIds.map(id =>
          getCourseById(id).then(res => res.data)
        );

        const courseList = await Promise.all(coursePromises);
        setCourses(courseList);

      } catch (err) {
        console.error(err);
        setError("Failed to load your enrolled courses");
      } finally {
        setLoading(false);
      }
    };

    fetchMyCourses();
  }, [user, navigate]); // ✅ safe dependencies

  // Navigate to course details
  const handleViewDetails = (courseId) => {
    navigate(`/courses/${courseId}`);
  };

  return (
    <div className="container mt-3 mb-2">
      <h2 className="text-center mb-5">My Enrolled Courses</h2>

      {/* Loader */}
      {loading && <Loader />}

      {/* Error */}
      {error && <ErrorMessage message={error} />}

      {/* No courses */}
      {!loading && courses.length === 0 && (
        <p className="text-center">You have not enrolled in any courses yet.</p>
      )}

      {/* Courses Grid */}
      <div className="row justify-content-center mt-5">
        {courses.map(course => (
          <div className="col-md-4 mb-4 py-5" key={course.courseId}>
            <CourseCard
              course={course}
              onViewDetails={handleViewDetails}
              showEnrollButton={false} // hide enroll button
            />
          </div>
        ))}
      </div>
    </div>
  );
};

export default MyCourses;
