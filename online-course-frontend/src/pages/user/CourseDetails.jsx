import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getCourseById } from "../../api/courseService";
import { enrollCourse } from "../../api/enrollmentService";
import Loader from "../../components/common/Loader";
import ErrorMessage from "../../components/common/ErrorMessage";

const CourseDetails = () => {
  const { courseId } = useParams();
  const [course, setCourse] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");



  const user = JSON.parse(localStorage.getItem("user"));

  // console.log(user);

  useEffect(() => {
    const fetchCourse = async () => {
      try {
        const response = await getCourseById(courseId);
        console.log(courseId)
        setCourse(response.data);
      } catch (err) {
        console.error(err);
        setError("Failed to load course details");
        alert("fails");
      } finally {
        setLoading(false);
      }
    };

    fetchCourse();
  }, [courseId]);



  const handleEnroll = async () => {
    if (!user) {
      alert("Please login first");
      return;
    }

    try {
      await enrollCourse(user.userId, course.courseId);
      alert("Course enrolled successfully!");
    } catch (err) {
      console.error(err);
      alert(err.response?.data?.message || "Enrollment failed!");
    }
  };

  if (loading) return <Loader />;
  if (error) return <ErrorMessage message={error} />;

  return (
    <div className="row mt-5 justify-content-center">
      <div className=" col-lg-6 card h-100 shadow-lg border-0 rounded-3 text-center">
        <div className="card-body d-flex flex-column">

          <h2 className="mb-3">{course.courseName}</h2>

          <p><strong>Instructor:</strong> {course.instructorName}</p>
          <p><strong>Price:</strong> {course.price}</p>
          <p><strong>Duration:</strong> {course.duration}</p>
          <p>{course.description}</p>


          <div className="row justify-content-center m-0 p-0">
            
              <button
                className="btn btn-success col-lg-3 m-0 "
                onClick={handleEnroll}

              >
                Enroll
              </button>
           
          </div>
        </div>
      </div>
    </div>
  );
};

export default CourseDetails;
