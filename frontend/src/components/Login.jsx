// src/components/Login.jsx
import React, { useState } from 'react';
import axios from 'axios';
import { Mail, Lock, Eye, EyeOff, ArrowRight } from 'lucide-react';
import img3 from '../assets/login.png';

const API_BASE_URL = 'http://localhost:5000/api';

const Login = ({ setUser, setToken }) => {
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const response = await axios.post(`${API_BASE_URL}/users/login`, formData);
      const { token, user } = response.data;
      localStorage.setItem('userToken', token);
      localStorage.setItem('userData', JSON.stringify(user));
      setToken(token);
      setUser(user);
    } catch (error) {
      setError(error.response?.data?.message || 'Login failed');
    } finally {
      setLoading(false);
    }
  };

  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };

  return (
    <div className="container   d-flex align-items-center justify-content-center">
      <div className="row w-100 rounded-4 overflow-hidden bg-transparent">
        {/* Left Column - Form */}
        <div className="col-lg-6 col-md-7 p-5 d-flex flex-column justify-content-center bg-transparent" 
              style={{ minHeight: '600px' }}
>
          <div className="mb-4">
            <h2 className="fw-bold  mb-2">Login</h2>
            <p className="text-muted">Please sign in to your account</p>
          </div>

          {error && (
            <div className="alert alert-danger d-flex align-items-center mb-4" role="alert">
              <i className="bi bi-exclamation-triangle-fill me-2"></i>
              {error}
            </div>
          )}

          <form onSubmit={handleLogin}>
            <div className="mb-3">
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
                  value={formData.email}
                  onChange={handleInputChange}
                  placeholder="Enter your email"
                  required
                  style={{ boxShadow: 'none',  }}
                />
              </div>
            </div>

            <div className="mb-3">
              <label htmlFor="password" className="form-label fw-semibold">
                Password
              </label>
              <div className="input-group">
                <span className="input-group-text border-end-0 bg-transparent">
                  <Lock size={18} className="text-muted" />
                </span>
                <input
                  type={showPassword ? 'text' : 'password'}
                  className="form-control border-start-0 border-end-0 ps-0 bg-transparent"
                  id="password"
                  name="password"
                  value={formData.password}
                  onChange={handleInputChange}
                  placeholder="Enter your password"
                  required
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
            </div>

            <div className="d-flex justify-content-between align-items-center mb-4">
              <div className="form-check">
                <input className="form-check-input" type="checkbox" id="rememberMe" />
                <label className="form-check-label text-muted" htmlFor="rememberMe">
                  Remember me
                </label>
              </div>
              <a href="/forgot-password" className="text-decoration-none text-primary">
                Forgot Password?
              </a>
            </div>

            <button
              type="submit"
              className="btn btn-primary w-100 py-2 mb-4 d-flex align-items-center justify-content-center"
              disabled={loading}
            >
              {loading ? (
                <>
                  <span className="spinner-border spinner-border-sm me-2" role="status"></span>
                  Signing in...
                </>
              ) : (
                <>
                  Sign In
                  <ArrowRight size={18} className="ms-2" />
                </>
              )}
            </button>
          </form>

          <div className="text-center">
            <p className="text-muted mb-0">
              Don't have an account?{' '}
              <a href="/register" className="text-primary text-decoration-none fw-semibold">
                Sign up here
              </a>
            </p>
          </div>
        </div>

        {/* Right Column - Image */}
        <div className="col-lg-6 col-md-5">
          <img src={img3} alt="Login Illustration" className="img-fluid w-100"  style={{height:500, objectFit:'cover'}} />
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

export default Login;
