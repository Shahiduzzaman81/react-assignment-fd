import coursesData from '../data/courses.json';

// Simulate API delay for realistic loading states
const simulateDelay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

export async function fetchCourses() {
  await simulateDelay(500); // 0.5 second delay
  return coursesData.courses;
}

export async function fetchCourseById(id) {
  await simulateDelay(300); // 0.3 second delay
  const course = coursesData.courses.find(course => course.id === parseInt(id));
  
  if (!course) {
    throw new Error(`Course with ID ${id} not found`);
  }
  
  return course;
}

export async function searchCourses(query) {
  await simulateDelay(400);
  const lowerQuery = query.toLowerCase();
  
  return coursesData.courses.filter(course => 
    course.title.toLowerCase().includes(lowerQuery) ||
    course.instructor.toLowerCase().includes(lowerQuery) ||
    course.tags.some(tag => tag.toLowerCase().includes(lowerQuery))
  );
}