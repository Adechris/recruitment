//  ;

// // src/App.js

// import React, { useState, useEffect } from 'react';
// import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
// import 'bootstrap/dist/css/bootstrap.min.css';

// // Authentication Components
// import Login from './components/Login';
// import Register from './components/Register';
// import ForgotPassword from './components/ForgotPassword';
// import ResetPassword from './components/ResetPassword';
// import UpdateProfile from './components/UpdateProfile';

// // Dashboard Components
// import DashboardOverview from './components/UserDashboard';
// import SubmitCredentials from './components/SubmissionForm';
// import SubmissionStatusPage from './components/SubmissionStatus';
// import ExamsPage from './components/ExamList';
// // import ExamResultsPage from './components/ExamResultsPage';

// // Exam Components
// import ExamInstructions from './components/ExamInstructions';
// import ExamInterface from './components/ExamInterface';

// // Layout Components
// import OffcanvasNavbar from './components/OffCanvasNavbar';
// import ChangePassword from './components/ChangePassword';

// const API_BASE_URL = 'http://localhost:5000/api';

// const App = () => {
//   const [user, setUser] = useState(null);
//   const [token, setToken] = useState(localStorage.getItem('userToken'));

//   useEffect(() => {
//     if (token) {
//       const userData = JSON.parse(localStorage.getItem('userData') || '{}');
//       if (userData.id) {
//         setUser(userData);
//       }
//     }
//   }, [token]);

//   const handleLogout = () => {
//     localStorage.removeItem('userToken');
//     localStorage.removeItem('userData');
//     setToken(null);
//     setUser(null);
//   };

//   // Protected Route Component
//   const ProtectedRoute = ({ children }) => {
//     return user ? children : <Navigate to="/" />;
//   };

//   // Public Route Component (redirect if already logged in)
//   const PublicRoute = ({ children }) => {
//     return !user ? children : <Navigate to="/dashboard" />;
//   };

//   return (
//     <Router>
//       <div className="container-fluid app-background">
//         {user && (
//           <OffcanvasNavbar
//             user={user}
//             handleLogout={handleLogout}
//             activeSection="dashboard"
//             setActiveSection={() => {}} 
//           />
//         )}
        
//         <div className="container mt-4">
//           <Routes>
//             {/* Public Routes */}
//             <Route 
//               path="/" 
//               element={
//                 <PublicRoute>
//                   <Login setUser={setUser} setToken={setToken} />
//                 </PublicRoute>
//               } 
//             />
//             <Route 
//               path="/register" 
//               element={
//                 <PublicRoute>
//                   <Register setCurrentView={() => {}} />
//                 </PublicRoute>
//               } 
//             />

//             <Route
//               path="/forgot-password"
//               element={
//                 <PublicRoute>
//                   <ForgotPassword />
//                 </PublicRoute>
//               }
//             />
//             <Route
//               path="/reset-password"
//               element={
//                 <PublicRoute>
//                   <ResetPassword />
//                 </PublicRoute>
//               }
//             />
//             <Route
//               path="/change-password"
//               element={
//                 <ProtectedRoute>
//                   <ChangePassword user={user} token={token} />
//                 </ProtectedRoute>
//               }
//             />

//             <Route
//               path="/update-profile"
//               element={
//                 <ProtectedRoute>
//                   <UpdateProfile user={user} token={token} />
//                 </ProtectedRoute>
//               }
//             />

//             {/* Protected Dashboard Routes */}
//             <Route 
//               path="/dashboard" 
//               element={
//                 <ProtectedRoute>
//                   <DashboardOverview user={user} token={token} />
//                 </ProtectedRoute>
//               } 
//             />

//             <Route 
//               path="/dashboard/submit" 
//               element={
//                 <ProtectedRoute>
//                   <SubmitCredentials user={user} token={token} />
//                 </ProtectedRoute>
//               } 
//             />
//             <Route 
//               path="/dashboard/status" 
//               element={
//                 <ProtectedRoute>
//                   <SubmissionStatusPage user={user} token={token} />
//                 </ProtectedRoute>
//               } 
//             />
//             <Route 
//               path="/dashboard/exams" 
//               element={
//                 <ProtectedRoute>
//                   <ExamsPage user={user} token={token} />
//                 </ProtectedRoute>
//               } 
//             />
//             {/* <Route 
//               path="/dashboard/results" 
//               element={
//                 <ProtectedRoute>
//                   <ExamResultsPage user={user} token={token} />
//                 </ProtectedRoute>
//               } 
//             /> */}

//             {/* Protected Exam Routes */}
//             <Route 
//               path="/exams/:examId/instructions" 
//               element={
//                 <ProtectedRoute>
//                   <ExamInstructions user={user} token={token} />
//                 </ProtectedRoute>
//               } 
//             />
//             <Route 
//               path="/exams/:examId/start" 
//               element={
//                 <ProtectedRoute>
//                   <ExamInterface token={token} user={user} />
//                 </ProtectedRoute>
//               } 
//             />

//             {/* Catch all route - redirect to dashboard if logged in, login if not */}
//             <Route 
//               path="*" 
//               element={user ? <Navigate to="/dashboard" /> : <Navigate to="/" />} 
//             />
//           </Routes>
//         </div>
//       </div>
//     </Router>
//   );
// };

// export default App;




// src/App.js

// import React, { useState, useEffect } from 'react';
// import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
// import 'bootstrap/dist/css/bootstrap.min.css';

// // Authentication Components
// import Login from './components/Login';
// import Register from './components/Register';
// import ForgotPassword from './components/ForgotPassword';
// import ResetPassword from './components/ResetPassword';
// import UpdateProfile from './components/UpdateProfile';

// // Dashboard Components
// import DashboardOverview from './components/UserDashboard';
// import SubmitCredentials from './components/SubmissionForm';
// import SubmissionStatusPage from './components/SubmissionStatus';
// import ExamsPage from './components/ExamList';
// // import ExamResultsPage from './components/ExamResultsPage';

// // Exam Components
// import ExamInstructions from './components/ExamInstructions';
// import ExamInterface from './components/ExamInterface';

// // Layout Components
// import OffcanvasNavbar from './components/OffCanvasNavbar';
// import ChangePassword from './components/ChangePassword';

// const API_BASE_URL = 'http://localhost:5000/api';

// const App = () => {
//   const [user, setUser] = useState(null);
//   const [token, setToken] = useState(localStorage.getItem('userToken'));

//   useEffect(() => {
//     if (token) {
//       const userData = JSON.parse(localStorage.getItem('userData') || '{}');
//       if (userData.id) {
//         setUser(userData);
//       }
//     }
//   }, [token]);

//   const handleLogout = () => {
//     localStorage.removeItem('userToken');
//     localStorage.removeItem('userData');
//     setToken(null);
//     setUser(null);
//   };

//   // Protected Route Component
//   const ProtectedRoute = ({ children }) => {
//     return user ? children : <Navigate to="/" />;
//   };

//   // Public Route Component (redirect if already logged in)
//   const PublicRoute = ({ children }) => {
//     return !user ? children : <Navigate to="/dashboard" />;
//   };

//   return (
//     <Router>
//       <div className="container-fluid app-background">
//         {user && (
//           <OffcanvasNavbar
//             user={user}
//             handleLogout={handleLogout}
//             activeSection="dashboard"
//             setActiveSection={() => {}} 
//           />
//         )}
        
//         <div className="container mt-4">
//           <Routes>
//             {/* Public Routes */}
//             <Route 
//               path="/" 
//               element={
//                 <PublicRoute>
//                   <Login setUser={setUser} setToken={setToken} />
//                 </PublicRoute>
//               } 
//             />
//             <Route 
//               path="/register" 
//               element={
//                 <PublicRoute>
//                   <Register setCurrentView={() => {}} />
//                 </PublicRoute>
//               } 
//             />

//             <Route
//               path="/forgot-password"
//               element={
//                 <PublicRoute>
//                   <ForgotPassword />
//                 </PublicRoute>
//               }
//             />
//             <Route
//               path="/reset-password"
//               element={
//                 <PublicRoute>
//                   <ResetPassword />
//                 </PublicRoute>
//               }
//             />
//             <Route
//               path="/change-password"
//               element={
//                 <ProtectedRoute>
//                   <ChangePassword user={user} token={token} />
//                 </ProtectedRoute>
//               }
//             />

//             <Route
//               path="/profile"
//               element={
//                 <ProtectedRoute>
//                   <UpdateProfile user={user} token={token} />
//                 </ProtectedRoute>
//               }
//             />

//             {/* Protected Dashboard Routes */}
//             <Route 
//               path="/dashboard" 
//               element={
//                 <ProtectedRoute>
//                   <DashboardOverview user={user} token={token} />
//                 </ProtectedRoute>
//               } 
//             />

//             <Route 
//               path="/dashboard/submit" 
//               element={
//                 <ProtectedRoute>
//                   <SubmitCredentials user={user} token={token} />
//                 </ProtectedRoute>
//               } 
//             />
//             <Route 
//               path="/dashboard/status" 
//               element={
//                 <ProtectedRoute>
//                   <SubmissionStatusPage user={user} token={token} />
//                 </ProtectedRoute>
//               } 
//             />
//             <Route 
//               path="/dashboard/exams" 
//               element={
//                 <ProtectedRoute>
//                   <ExamsPage user={user} token={token} userId={user?.id} />
//                 </ProtectedRoute>
//               } 
//             />
//             {/* <Route 
//               path="/dashboard/results" 
//               element={
//                 <ProtectedRoute>
//                   <ExamResultsPage user={user} token={token} />
//                 </ProtectedRoute>
//               } 
//             /> */}

//             {/* Protected Exam Routes */}
//             <Route 
//               path="/exams/:examId/instructions" 
//               element={
//                 <ProtectedRoute>
//                   <ExamInstructions user={user} token={token} />
//                 </ProtectedRoute>
//               } 
//             />
//             <Route 
//               path="/exams/:examId/start" 
//               element={
//                 <ProtectedRoute>
//                   <ExamInterface token={token} user={user} />
//                 </ProtectedRoute>
//               } 
//             />

//             {/* Catch all route - redirect to dashboard if logged in, login if not */}
//             <Route 
//               path="*" 
//               element={user ? <Navigate to="/dashboard" /> : <Navigate to="/" />} 
//             />
//           </Routes>
//         </div>
//       </div>
//     </Router>
//   );
// };

// export default App;

import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';

// Authentication Components
import Login from './components/Login';
import Register from './components/Register';
import ForgotPassword from './components/ForgotPassword';
import ResetPassword from './components/ResetPassword';
import Profile from './components/Profile';
import UpdateProfile from './components/UpdateProfile';

// Dashboard Components
import DashboardOverview from './components/UserDashboard';
import SubmitCredentials from './components/SubmissionForm';
import SubmissionStatusPage from './components/SubmissionStatus';
import ExamsPage from './components/ExamList';

// Exam Components
import ExamInstructions from './components/ExamInstructions';
import ExamInterface from './components/ExamInterface';

// Layout Components
import OffcanvasNavbar from './components/OffCanvasNavbar';
import ChangePassword from './components/ChangePassword';

const API_BASE_URL = 'http://localhost:5000/api';

const App = () => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(localStorage.getItem('userToken') || null);

  useEffect(() => {
    if (token) {
      const userData = JSON.parse(localStorage.getItem('userData') || '{}');
      if (userData.id) {
        setUser(userData);
      }
    } else {
      setUser(null);
    }
  }, [token]);

  const handleLogout = () => {
    localStorage.removeItem('userToken');
    localStorage.removeItem('userData');
    setToken(null);
    setUser(null);
  };

  // Protected Route Component
  const ProtectedRoute = ({ children }) => {
    return user ? children : <Navigate to="/" />;
  };

  // Public Route Component (redirect if already logged in)
  const PublicRoute = ({ children }) => {
    return !user ? children : <Navigate to="/dashboard" />;
  };

  return (
    <Router>
      <div className="container-fluid app-background">
        {user && <OffcanvasNavbar user={user} handleLogout={handleLogout} />}

        <div className="container mt-4">
          <Routes>
            {/* Public Routes */}
            <Route
              path="/"
              element={
                <PublicRoute>
                  <Login setUser={setUser} setToken={setToken} />
                </PublicRoute>
              }
            />
            <Route
              path="/register"
              element={
                <PublicRoute>
                  <Register />
                </PublicRoute>
              }
            />
            <Route
              path="/forgot-password"
              element={
                <PublicRoute>
                  <ForgotPassword />
                </PublicRoute>
              }
            />
            <Route
              path="/reset-password"
              element={
                <PublicRoute>
                  <ResetPassword />
                </PublicRoute>
              }
            />

            {/* Protected Routes */}
            <Route
              path="/change-password"
              element={
                <ProtectedRoute>
                  <ChangePassword user={user} token={token} />
                </ProtectedRoute>
              }
            />
             <Route
              path="/profile"
              element={
                <ProtectedRoute>
                  <Profile user={user} />
                </ProtectedRoute>
              }
            />
            <Route
              path="/update-profile"
              element={
                <ProtectedRoute>
                  <UpdateProfile user={user} setUser={setUser} token={token} />
                </ProtectedRoute>
              }
            />
            <Route
              path="/dashboard"
              element={
                <ProtectedRoute>
                  <DashboardOverview user={user} token={token} />
                </ProtectedRoute>
              }
            />
            <Route
              path="/dashboard/submit"
              element={
                <ProtectedRoute>
                  <SubmitCredentials user={user} token={token} />
                </ProtectedRoute>
              }
            />
            <Route
              path="/dashboard/status"
              element={
                <ProtectedRoute>
                  <SubmissionStatusPage user={user} token={token} />
                </ProtectedRoute>
              }
            />
            <Route
              path="/dashboard/exams"
              element={
                <ProtectedRoute>
                  <ExamsPage user={user} token={token} userId={user?.id} />
                </ProtectedRoute>
              }
            />

            {/* Exam Routes */}
            <Route
              path="/exams/:examId/instructions"
              element={
                <ProtectedRoute>
                  <ExamInstructions user={user} token={token} />
                </ProtectedRoute>
              }
            />
            <Route
              path="/exams/:examId/start"
              element={
                <ProtectedRoute>
                  <ExamInterface token={token} user={user} />
                </ProtectedRoute>
              }
            />

            {/* Catch all route - redirect to dashboard if logged in, login if not */}
            <Route
              path="*"
              element={user ? <Navigate to="/dashboard" /> : <Navigate to="/" />}
            />
          </Routes>
        </div>
      </div>
    </Router>
  );
};

export default App;
