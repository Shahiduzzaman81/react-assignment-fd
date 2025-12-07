import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { fetchCourseById } from '../utils/api';
import { useAuth } from '../context/AuthContext';
import LoadingSpinner from '../components/LoadingSpinner';

export default function Checkout() {
  const { id } = useParams();
  const { currentUser } = useAuth();
  const navigate = useNavigate();
  const [course, setCourse] = useState(null);
  const [loading, setLoading] = useState(true);
  const [orderSuccess, setOrderSuccess] = useState(false);

  useEffect(() => {
    async function loadCourse() {
      try {
        const data = await fetchCourseById(id);
        setCourse(data);
      } catch (error) {
        console.error('Error loading course:', error);
      } finally {
        setLoading(false);
      }
    }
    loadCourse();
  }, [id]);

  function handlePlaceOrder() {
    // Simulate order processing
    setTimeout(() => {
      setOrderSuccess(true);
      // In real app, save order to database
    }, 1500);
  }

  if (loading) return <LoadingSpinner />;
  if (!currentUser) navigate('/login');

  if (orderSuccess) {
    return (
      <div className="checkout-success">
        <h2>🎉 Enrollment Successful!</h2>
        <p>You have successfully enrolled in "{course?.title}"</p>
        <p>Check your email for course access details.</p>
        <button onClick={() => navigate('/dashboard')} className="btn-primary">
          Go to Dashboard
        </button>
      </div>
    );
  }

  return (
    <div className="checkout">
      <h2>Complete Your Enrollment</h2>
      
      <div className="checkout-container">
        <div className="order-summary">
          <h3>Order Summary</h3>
          <div className="course-summary">
            <img src={course?.thumbnail} alt={course?.title} />
            <div>
              <h4>{course?.title}</h4>
              <p>By {course?.instructor}</p>
            </div>
            <span className="price">${course?.price}</span>
          </div>
          
          <div className="total">
            <span>Total</span>
            <span>${course?.price}</span>
          </div>
        </div>

        <div className="payment-details">
          <h3>Payment Details</h3>
          <div className="user-info">
            <p><strong>Email:</strong> {currentUser?.email}</p>
            <p>Payment will be processed securely through our payment partner.</p>
          </div>
          
          <div className="payment-methods">
            <div className="payment-method">
              <input type="radio" id="card" name="payment" defaultChecked />
              <label htmlFor="card">Credit/Debit Card</label>
            </div>
            <div className="payment-method">
              <input type="radio" id="paypal" name="payment" />
              <label htmlFor="paypal">PayPal</label>
            </div>
          </div>

          <button onClick={handlePlaceOrder} className="btn-primary btn-pay">
            Confirm Enrollment - ${course?.price}
          </button>
        </div>
      </div>
    </div>
  );
}