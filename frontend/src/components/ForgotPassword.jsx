// src/components/ForgotPassword.jsx
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { Mail, ArrowRight, ArrowLeft } from 'lucide-react';
import img3 from '../assets/login.png'; // You can use a different image if needed

const API_BASE_URL = 'http://localhost:5000/api';

const ForgotPassword = () => {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleInputChange = (e) => {
    setEmail(e.target.value);
  };

    const navigate = useNavigate();
  const handleForgotPassword = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setSuccess('');

    try {
      const response = await axios.post(`${API_BASE_URL}/users/forgot-password`, { email });
      setSuccess(response.data.message || 'Password reset link sent to your email');
      setEmail(''); // Clear the form
    } catch (error) {
      setError(error.response?.data?.message || 'Failed to send reset link');
    } finally {
      setLoading(false);
    }
  };

  return (<>
      <ArrowLeft 
          onClick={() => navigate(-1)} 
          className="cursor-pointer text-xl" 
        />
      <div className="container d-flex align-items-center justify-content-center">
      
      <div className="row w-100 rounded-4 overflow-hidden bg-transparent">
        {/* Left Column - Form */}
        <div className="col-lg-6 col-md-7 p-5 d-flex flex-column justify-content-center bg-transparent">
          <div className="mb-4">
            <h2 className="fw-bold mb-2">Forgot Password</h2>
            <p className="text-muted">Enter your email address and we'll send you a link to reset your password</p>
          </div>

          {error && (
            <div className="alert alert-danger d-flex align-items-center mb-4" role="alert">
              <i className="bi bi-exclamation-triangle-fill me-2"></i>
              {error}
            </div>
          )}

          {success && (
            <div className="alert alert-success d-flex align-items-center mb-4" role="alert">
              <i className="bi bi-check-circle-fill me-2"></i>
              {success}
            </div>
          )}

          <form onSubmit={handleForgotPassword}>
            <div className="mb-4">
              <label htmlFor="email" className="form-label fw-semibold">
                Email Address
              </label>
              <div className="input-group">
                <span className="input-group-text border-end-0 bg-transparent">
                  <Mail size={18} className="text-muted" />
                </span>
                <input
                  type="email"
                  className="form-control border-start-0 ps-0 bg-transparent"
                  id="email"
                  name="email"
                  value={email}
                  onChange={handleInputChange}
                  placeholder="Enter your email address"
                  required
                  style={{ boxShadow: 'none' }}
                />
              </div>
            </div>

            <button
              type="submit"
              className="btn btn-primary w-100 py-2 mb-4 d-flex align-items-center justify-content-center"
              disabled={loading}
            >
              {loading ? (
                <>
                  <span className="spinner-border spinner-border-sm me-2" role="status"></span>
                  Sending...
                </>
              ) : (
                <>
                  Send Reset Link
                  <ArrowRight size={18} className="ms-2" />
                </>
              )}
            </button>
          </form>

          <div className="text-center">
            <p className="text-muted mb-0">
              Remember your password?{' '}
              <a href="/login" className="text-primary text-decoration-none fw-semibold d-inline-flex align-items-center">
                <ArrowLeft size={16} className="me-1" />
                Back to Login
              </a>
            </p>
          </div>
        </div>

        {/* Right Column - Image */}
        <div className="col-lg-6 col-md-5">
          <img src={img3} alt="Forgot Password Illustration" className="img-fluid w-100" style={{height:500, objectFit:'cover'}} />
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

        .alert {
          border-radius: 0.5rem;
          border: none;
        }

        .alert-success {
          background-color: #d1edff;
          color: #0f5132;
          border-color: #badbcc;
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
    </>

  );
};

export default ForgotPassword;