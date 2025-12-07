import { Link } from 'react-router-dom';

export default function CourseCard({ course }) {
  return (
    <div className="course-card">
      <img src={course.thumbnail} alt={course.title} className="course-thumbnail" />
      <div className="course-info">
        <h3>{course.title}</h3>
        <p className="instructor">By {course.instructor}</p>
        <div className="course-meta">
          <span className="rating">⭐ {course.rating}</span>
          <span className="students">👥 {course.students} students</span>
        </div>
        <p className="price">${course.price}</p>
        <div className="course-tags">
          {course.tags.map((tag, index) => (
            <span key={index} className="tag">{tag}</span>
          ))}
        </div>
        <Link to={`/course/${course.id}`} className="view-details">
          View Details
        </Link>
      </div>
    </div>
  );
}