import { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { fetchCourseById } from '../utils/api';
import { useAuth } from '../context/AuthContext';
import LoadingSpinner from '../components/LoadingSpinner';

export default function CourseDetails() {
  const { id } = useParams();
  const { currentUser } = useAuth();
  const navigate = useNavigate();
  const [course, setCourse] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function loadCourse() {
      try {
        const data = await fetchCourseById(id);
        if (data) {
          setCourse(data);
        } else {
          setError('Course not found');
        }
      } catch (err) {
        setError('Failed to load course details');
      } finally {
        setLoading(false);
      }
    }
    loadCourse();
  }, [id]);

  function handleEnroll() {
    if (!currentUser) {
      navigate('/login');
      return;
    }
    navigate(`/checkout/${id}`);
  }

  if (loading) return <LoadingSpinner />;
  if (error) return <div className="error">{error}</div>;
  if (!course) return <div>Course not found</div>;

  return (
    <div className="course-details">
      <div className="course-header">
        <img src={course.thumbnail} alt={course.title} className="course-hero" />
        <div className="course-header-info">
          <h1>{course.title}</h1>
          <p className="instructor">By {course.instructor}</p>
          <div className="course-stats">
            <span>⭐ {course.rating} ({course.reviews} reviews)</span>
            <span>👥 {course.students} students</span>
            <span>⏱️ {course.duration}</span>
          </div>
          <p className="price-tag">${course.price}</p>
          <button onClick={handleEnroll} className="enroll-btn">
            {currentUser ? 'Enroll Now' : 'Login to Enroll'}
          </button>
        </div>
      </div>

      <div className="course-content">
        <div className="course-description">
          <h2>Description</h2>
          <p>{course.description}</p>
        </div>

        <div className="course-curriculum">
          <h2>What You'll Learn</h2>
          <ul>
            {course.learningOutcomes?.map((outcome, index) => (
              <li key={index}>{outcome}</li>
            ))}
          </ul>
        </div>

        <div className="prerequisites">
          <h2>Prerequisites</h2>
          <ul>
            {course.prerequisites?.map((req, index) => (
              <li key={index}>{req}</li>
            ))}
          </ul>
        </div>

        <div className="enroll-section">
          <h3>Ready to start learning?</h3>
          <button onClick={handleEnroll} className="enroll-btn-large">
            {currentUser ? 'Enroll in this Course - $' + course.price : 'Login to Enroll'}
          </button>
        </div>
      </div>
    </div>
  );
}