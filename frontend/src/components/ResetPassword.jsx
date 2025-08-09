// src/components/ResetPassword.jsx
import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Lock, Eye, EyeOff, ArrowRight,ArrowLeft, CheckCircle } from 'lucide-react';
import { useLocation, useNavigate } from 'react-router-dom';
import img3 from '../assets/login.png'; // You can use a different image if needed

const API_BASE_URL = 'http://localhost:5000/api';

const ResetPassword = () => {
  const [formData, setFormData] = useState({
    newPassword: '',
    confirmPassword: ''
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [token, setToken] = useState('');

  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    // Extract token from URL parameters
    const urlParams = new URLSearchParams(location.search);
    const tokenFromUrl = urlParams.get('token');
    
    if (!tokenFromUrl) {
      setError('Invalid or missing reset token');
    } else {
      setToken(tokenFromUrl);
    }
  }, [location]);

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleResetPassword = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setSuccess('');

    // Validate passwords match
    if (formData.newPassword !== formData.confirmPassword) {
      setError('Passwords do not match');
      setLoading(false);
      return;
    }

    // Validate password strength
    if (formData.newPassword.length < 6) {
      setError('Password must be at least 6 characters long');
      setLoading(false);
      return;
    }

    try {
      const response = await axios.post(`${API_BASE_URL}/users/reset-password`, {
        token,
        newPassword: formData.newPassword
      });
      
      setSuccess(response.data.message || 'Password reset successfully');
      
      // Redirect to login after 3 seconds
      setTimeout(() => {
        navigate('/login');
      }, 3000);
      
    } catch (error) {
      setError(error.response?.data?.message || 'Failed to reset password');
    } finally {
      setLoading(false);
    }
  };

  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };

  const toggleConfirmPasswordVisibility = () => {
    setShowConfirmPassword(!showConfirmPassword);
  };

  if (success) {
    return (
      <div className="container d-flex align-items-center justify-content-center">
       
        <div className="row w-100 rounded-4 overflow-hidden bg-transparent">
          <div className="col-12 p-5 d-flex flex-column align-items-center justify-content-center text-center bg-transparent">
            <CheckCircle size={64} className="text-success mb-4" />
            <h2 className="fw-bold text-success mb-3">Password Reset Successful!</h2>
            <p className="text-muted mb-4">Your password has been successfully reset. You will be redirected to the login page in a few seconds.</p>
            <div className="spinner-border text-primary" role="status">
              <span className="visually-hidden">Loading...</span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="container d-flex align-items-center justify-content-center">
      <div className="row w-100 rounded-4 overflow-hidden bg-transparent">
        {/* Left Column - Form */}
        <div className="col-lg-6 col-md-7 p-5 d-flex flex-column justify-content-center bg-transparent">
          <div className="mb-4">
            <h2 className="fw-bold mb-2">Reset Password</h2>
            <p className="text-muted">Enter your new password below</p>
          </div>

          {error && (
            <div className="alert alert-danger d-flex align-items-center mb-4" role="alert">
              <i className="bi bi-exclamation-triangle-fill me-2"></i>
              {error}
            </div>
          )}

          <form onSubmit={handleResetPassword}>
            <div className="mb-3">
              <label htmlFor="newPassword" className="form-label fw-semibold">
                New Password
              </label>
              <div className="input-group">
                <span className="input-group-text border-end-0 bg-transparent">
                  <Lock size={18} className="text-muted" />
                </span>
                <input
                  type={showPassword ? 'text' : 'password'}
                  className="form-control border-start-0 border-end-0 ps-0 bg-transparent"
                  id="newPassword"
                  name="newPassword"
                  value={formData.newPassword}
                  onChange={handleInputChange}
                  placeholder="Enter your new password"
                  required
                  minLength="6"
                  style={{ boxShadow: 'none' }}
                />
                <button
                  type="button"
                  className="btn btn-outline-secondary border-start-0"
                  onClick={togglePasswordVisibility}
                  style={{ backgroundColor: 'transparent' }}
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
              <small className="text-muted">Password must be at least 6 characters long</small>
            </div>

            <div className="mb-4">
              <label htmlFor="confirmPassword" className="form-label fw-semibold">
                Confirm New Password
              </label>
              <div className="input-group">
                <span className="input-group-text border-end-0 bg-transparent">
                  <Lock size={18} className="text-muted" />
                </span>
                <input
                  type={showConfirmPassword ? 'text' : 'password'}
                  className="form-control border-start-0 border-end-0 ps-0 bg-transparent"
                  id="confirmPassword"
                  name="confirmPassword"
                  value={formData.confirmPassword}
                  onChange={handleInputChange}
                  placeholder="Confirm your new password"
                  required
                  style={{ boxShadow: 'none' }}
                />
                <button
                  type="button"
                  className="btn btn-outline-secondary border-start-0"
                  onClick={toggleConfirmPasswordVisibility}
                  style={{ backgroundColor: 'transparent' }}
                >
                  {showConfirmPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              className="btn btn-primary w-100 py-2 mb-4 d-flex align-items-center justify-content-center"
              disabled={loading || !token}
            >
              {loading ? (
                <>
                  <span className="spinner-border spinner-border-sm me-2" role="status"></span>
                  Resetting...
                </>
              ) : (
                <>
                  Reset Password
                  <ArrowRight size={18} className="ms-2" />
                </>
              )}
            </button>
          </form>

          <div className="text-center">
            <p className="text-muted mb-0">
              Remember your password?{' '}
              <a href="/login" className="text-primary text-decoration-none fw-semibold">
                Back to Login
              </a>
            </p>
          </div>
        </div>

        {/* Right Column - Image */}
        <div className="col-lg-6 col-md-5">
          <img src={img3} alt="Reset Password Illustration" className="img-fluid w-100" style={{height:500, objectFit:'cover'}} />
        </div>
      </div>

      <style jsx>{`
        .input-group-text {
          border-color: #dee2e6;
        }

        .form-control:focus {
          border-color: #86b7fe;
          box-shadow: 0 0 0 0.25rem rgba(13, 110, 253, 0.25);
        }

        .btn-primary {
          background: linear-gradient(135deg, #007bff 0%, #0056b3 100%);
          border: none;
          font-weight: 600;
          transition: all 0.3s ease;
        }

        .btn-primary:hover {
          transform: translateY(-1px);
          box-shadow: 0 4px 12px rgba(0, 123, 255, 0.3);
        }

        .btn-primary:disabled {
          opacity: 0.6;
          transform: none;
          box-shadow: none;
        }

        .btn-outline-secondary {
          border-color: #dee2e6;
          color: #6c757d;
          transition: all 0.3s ease;
        }

        .btn-outline-secondary:hover {
          background-color: #f8f9fa;
          border-color: #adb5bd;
          color: #495057;
        }

        .alert {
          border-radius: 0.5rem;
          border: none;
        }

        .rounded-4 {
          border-radius: 1rem !important;
        }

        @media (max-width: 768px) {
          .container {
            padding: 1rem;
          }

          .col-lg-6 {
            padding: 2rem !important;
          }
        }
      `}</style>
    </div>
  );
};

export default ResetPassword;