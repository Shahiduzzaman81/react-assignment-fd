import { useState, useEffect } from 'react';
import { fetchCourses } from '../utils/api';
import CourseCard from '../components/CourseCard';
import LoadingSpinner from '../components/LoadingSpinner';

export default function Home() {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function loadCourses() {
      try {
        const data = await fetchCourses();
        setCourses(data.slice(0, 6)); // Show only 6 courses on home
      } catch (err) {
        setError('Failed to load courses');
      } finally {
        setLoading(false);
      }
    }
    loadCourses();
  }, []);

  if (loading) return <LoadingSpinner />;
  if (error) return <div className="error">{error}</div>;

  return (
    <div className="home">
      <header className="hero">
        <h1>Master New Skills with Expert-Led Courses</h1>
        <p>Learn from industry professionals at your own pace</p>
      </header>

      <section className="featured-courses">
        <h2>Featured Courses</h2>
        <div className="courses-grid">
          {courses.map(course => (
            <CourseCard key={course.id} course={course} />
          ))}
        </div>
      </section>
    </div>
  );
}