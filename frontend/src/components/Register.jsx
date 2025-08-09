// // src/components/Register.jsx
// import React, { useState } from 'react';
// import axios from 'axios';

// const API_BASE_URL = 'http://localhost:5000/api';

// const Register = ({ setCurrentView }) => {
//   const [formData, setFormData] = useState({
//     firstname: '',
//     lastname: '',
//     email: '',
//     password: '',
//     confirmPassword: ''
//   });
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState('');

//   const handleInputChange = (e) => {
//     setFormData({ ...formData, [e.target.name]: e.target.value });
//   };

//   const handleRegister = async (e) => {
//     e.preventDefault();
//     setLoading(true);
//     setError('');

//     if (formData.password !== formData.confirmPassword) {
//       setError('Passwords do not match');
//       setLoading(false);
//       return;
//     }

//     try {
//       await axios.post(`${API_BASE_URL}/users/register`, formData);
//       alert('Registration successful! Please login.');
//       setCurrentView('login');
//     } catch (error) {
//       setError(error.response?.data?.message || 'Registration failed');
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div className="card">
//       <div className="card-header">
//         <h5>Register</h5>
//       </div>
//       <div className="card-body">
//         {error && <div className="alert alert-danger" role="alert">{error}</div>}
//         <form onSubmit={handleRegister}>
//           <div className="mb-3">
//             <label className="form-label">First Name</label>
//             <input
//               type="text"
//               className="form-control"
//               name="firstname"
//               value={formData.firstname}
//               onChange={handleInputChange}
//               required
//             />
//           </div>
//           <div className="mb-3">
//             <label className="form-label">Last Name</label>
//             <input
//               type="text"
//               className="form-control"
//               name="lastname"
//               value={formData.lastname}
//               onChange={handleInputChange}
//               required
//             />
//           </div>
//           <div className="mb-3">
//             <label className="form-label">Email</label>
//             <input
//               type="email"
//               className="form-control"
//               name="email"
//               value={formData.email}
//               onChange={handleInputChange}
//               required
//             />
//           </div>
//           <div className="mb-3">
//             <label className="form-label">Password</label>
//             <input
//               type="password"
//               className="form-control"
//               name="password"
//               value={formData.password}
//               onChange={handleInputChange}
//               required
//             />
//           </div>
//           <div className="mb-3">
//             <label className="form-label">Confirm Password</label>
//             <input
//               type="password"
//               className="form-control"
//               name="confirmPassword"
//               value={formData.confirmPassword}
//               onChange={handleInputChange}
//               required
//             />
//           </div>
//           <button type="submit" className="btn btn-primary" disabled={loading}>
//             {loading ? 'Registering...' : 'Register'}
//           </button>
//         </form>
//       </div>
//     </div>
//   );
// };

// export default Register;



// src/components/Register.jsx
import React, { useState } from 'react';
import {useNavigate} from 'react-router-dom';
import axios from 'axios';
import { User, Mail, Lock, Eye, EyeOff, ArrowRight } from 'lucide-react';
import img4 from '../assets/login.png'; // Make sure to have a corresponding image

const API_BASE_URL = 'http://localhost:5000/api';

const Register = ({ setCurrentView }) => {

const navigate = useNavigate();

  const [formData, setFormData] = useState({
    firstname: '',
    lastname: '',
    email: '',
    password: '',
    confirmPassword: ''
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    if (formData.password !== formData.confirmPassword) {
      setError('Passwords do not match');
      setLoading(false);
      return;
    }

    try {
      await axios.post(`${API_BASE_URL}/users/register`, formData);
      alert('Registration successful! Please login.');
      // Redirect to login view
      navigate('/login'); // Use navigate to redirect to login page
      setCurrentView('login');
    } catch (error) {
      setError(error.response?.data?.message || 'Registration failed');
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

  return (
    <div className="container d-flex align-items-center justify-content-center">
      <div className="row w-100 rounded-4 overflow-hidden bg-transparent">
        {/* Left Column - Form */}
        <div className="col-lg-6 col-md-7 p-5 d-flex flex-column justify-content-center bg-transparent">
          <div className="mb-4">
            <h2 className="fw-bold mb-2">Register</h2>
            <p className="text-muted">Create your account to get started</p>
          </div>

          {error && (
            <div className="alert alert-danger d-flex align-items-center mb-4" role="alert">
              <i className="bi bi-exclamation-triangle-fill me-2"></i>
              {error}
            </div>
          )}

          <form onSubmit={handleRegister}>
            <div className="mb-3">
              <label htmlFor="firstname" className="form-label fw-semibold">
                First Name
              </label>
              <div className="input-group">
                <span className="input-group-text border-end-0 bg-transparent">
                  <User size={18} className="text-muted" />
                </span>
                <input
                  type="text"
                  className="form-control border-start-0 ps-0 bg-transparent"
                  id="firstname"
                  name="firstname"
                  value={formData.firstname}
                  onChange={handleInputChange}
                  placeholder="Enter your first name"
                  required
                  style={{ boxShadow: 'none' }}
                />
              </div>
            </div>

            <div className="mb-3">
              <label htmlFor="lastname" className="form-label fw-semibold">
                Last Name
              </label>
              <div className="input-group">
                <span className="input-group-text border-end-0 bg-transparent">
                  <User size={18} className="text-muted" />
                </span>
                <input
                  type="text"
                  className="form-control border-start-0 ps-0 bg-transparent"
                  id="lastname"
                  name="lastname"
                  value={formData.lastname}
                  onChange={handleInputChange}
                  placeholder="Enter your last name"
                  required
                  style={{ boxShadow: 'none' }}
                />
              </div>
            </div>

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
                  style={{ boxShadow: 'none' }}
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

            <div className="mb-3">
              <label htmlFor="confirmPassword" className="form-label fw-semibold">
                Confirm Password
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
                  placeholder="Confirm your password"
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
              disabled={loading}
            >
              {loading ? (
                <>
                  <span className="spinner-border spinner-border-sm me-2" role="status"></span>
                  Registering...
                </>
              ) : (
                <>
                  Register
                  <ArrowRight size={18} className="ms-2" />
                </>
              )}
            </button>
          </form>

          <div className="text-center">
            <p className="text-muted mb-0">
              Already have an account?{' '}
              <a href="/login" className="text-primary text-decoration-none fw-semibold">
                Sign in here
              </a>
            </p>
          </div>
        </div>

        {/* Right Column - Image */}
        <div className="col-lg-6 col-md-5">
          <img src={img4} alt="Register Illustration" className="img-fluid w-100" style={{height:500, objectFit:'cover'}} />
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

export default Register;
