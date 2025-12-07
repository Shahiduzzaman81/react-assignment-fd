import { useAuth } from '../context/AuthContext';
import { useState, useEffect } from 'react';
import { fetchCourses } from '../utils/api';
import CourseCard from '../components/CourseCard';
import LoadingSpinner from '../components/LoadingSpinner';

export default function Dashboard() {
  const { currentUser } = useAuth();
  const [enrolledCourses, setEnrolledCourses] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadEnrolledCourses() {
      try {
        const allCourses = await fetchCourses();
        // Simulating enrolled courses (in real app, this would come from backend)
        const enrolled = allCourses.slice(0, 3);
        setEnrolledCourses(enrolled);
      } catch (error) {
        console.error('Error loading courses:', error);
      } finally {
        setLoading(false);
      }
    }
    loadEnrolledCourses();
  }, []);

  if (loading) return <LoadingSpinner />;

  return (
    <div className="dashboard">
      <div className="dashboard-header">
        <h1>Welcome back, {currentUser.email.split('@')[0]}!</h1>
        <p>Continue your learning journey</p>
      </div>

      <div className="user-info">
        <div className="info-card">
          <h3>Profile Information</h3>
          <p><strong>Email:</strong> {currentUser.email}</p>
          <p><strong>Account Created:</strong> {new Date(currentUser.metadata.creationTime).toLocaleDateString()}</p>
        </div>
      </div>

      <section className="my-courses">
        <h2>My Enrolled Courses</h2>
        {enrolledCourses.length > 0 ? (
          <div className="courses-grid">
            {enrolledCourses.map(course => (
              <CourseCard key={course.id} course={course} />
            ))}
          </div>
        ) : (
          <p>You haven't enrolled in any courses yet.</p>
        )}
      </section>
    </div>
  );
}