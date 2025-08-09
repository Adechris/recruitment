import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';
import AuthSection from './components/AuthSection';
import AdminDashboard from './components/AdminDashboard';
import SubmissionDetail from './components/SubmissionDetail';
import DepartmentList from './components/DepartmentList';
import DepartmentForm from './components/DepartmentForm';
import ExamList from './components/ExamList';
import ExamForm from './components/ExamForm';
import QuestionList from './components/QuestionList';
import QuestionForm from './components/QuestionForm';
import Navbar from './components/Navbar';
import ProtectedRoute from './components/ProtectedRoutes';

const App = () => {
  const [admin, setAdmin] = useState(null);
  const [token, setToken] = useState(localStorage.getItem('adminToken'));

  useEffect(() => {
    if (token) {
      const adminData = JSON.parse(localStorage.getItem('adminData') || '{}');
      if (adminData.id) {
        setAdmin(adminData);
      }
    }
  }, [token]);

  const handleLogout = () => {
    localStorage.removeItem('adminToken');
    localStorage.removeItem('adminData');
    setToken(null);
    setAdmin(null);
  };

  return (
    <Router>
      <div className="container-fluid">
        <Navbar admin={admin} handleLogout={handleLogout} />
        <div className="container mt-4">
          <Routes>
            <Route path="/login" element={!admin ? <AuthSection setAdmin={setAdmin} setToken={setToken} /> : <Navigate to="/dashboard" replace />} />
            <Route element={<ProtectedRoute admin={admin} />}>
              <Route path="/dashboard" element={<AdminDashboard admin={admin} token={token} />} />
              <Route path="/submission/:id" element={<SubmissionDetail token={token} />} />
              <Route path="/departments" element={<DepartmentList token={token} />} />
              <Route path="/departments/add" element={<DepartmentForm token={token} />} />
              <Route path="/departments/edit/:id" element={<DepartmentForm token={token} />} />
              <Route path="/exams" element={<ExamList token={token} />} />
              <Route path="/exams/add" element={<ExamForm token={token} />} />
              <Route path="/exams/edit/:id" element={<ExamForm token={token} />} />
              <Route path="/exams/:examId/questions" element={<QuestionList token={token} />} />
              <Route path="/exams/:examId/questions/add" element={<QuestionForm token={token} />} />
              <Route path="/exams/:examId/questions/edit/:id" element={<QuestionForm token={token} />} />
            </Route>
            <Route path="/" element={<Navigate to={admin ? "/dashboard" : "/login"} replace />} />
          </Routes>
        </div>
      </div>
    </Router>
  );
};

export default App;
