import { useNavigate } from "react-router-dom";

const CourseCard = ({ course }) => {
  const navigate = useNavigate();

  return (
    <div className="card h-100 shadow-lg border-0 rounded-3 text-center">
      <div className="card-body d-flex flex-column">
        {/* Course Name */}
        <h5 className="card-title fw-bold">{course.courseName}</h5>

        {/* Description */}
        <p className="card-text text-truncate" style={{ maxHeight: "4.5em", overflow: "hidden" }}>
          {course.description}
        </p>

        {/* View Details Button */}
        <div className="mt-auto">
          <button
            className="btn btn-primary w-100"
            onClick={() => navigate(`/courses/${course.courseId}`)}
          >
            View Details
          </button>
        </div>
      </div>
    </div>
  );
};

export default CourseCard;
