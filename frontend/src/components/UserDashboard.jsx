 

// src/components/DashboardOverview.jsx
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
 
 import {
  FileText,
  ClipboardList,
  ClipboardCheck,
  FileCheck,
  BookOpen,
  Settings,
  KeyRound
} from 'lucide-react';

const API_BASE_URL = 'http://localhost:5000/api';

const DashboardOverview = ({ user, token }) => {
  const navigate = useNavigate();
  const [stats, setStats] = useState({
    totalSubmissions: 0,
    pendingSubmissions: 0,
    approvedSubmissions: 0,
    availableExams: 0,
    completedExams: 0,
    upcomingExams: 0
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboardStats();
  }, [token]);

  const fetchDashboardStats = async () => {
    try {
      // Fetch submissions
      const submissionsResponse = await fetch(`${API_BASE_URL}/users/submissions`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      const submissionsData = await submissionsResponse.json();
      
      // Fetch exams
      const examsResponse = await fetch(`${API_BASE_URL}/exams`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      const examsData = await examsResponse.json();
      
      // Fetch exam attempts
      const attemptsResponse = await fetch(`${API_BASE_URL}/exam-attempts`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      const attemptsData = await attemptsResponse.json();

      const submissions = submissionsData.submissions || [];
      const exams = examsData.exams || [];
      const attempts = attemptsData.attempts || [];

      setStats({
        totalSubmissions: submissions.length,
        pendingSubmissions: submissions.filter(s => s.status === 'pending').length,
        approvedSubmissions: submissions.filter(s => s.status === 'approved').length,
        availableExams: exams.length,
        completedExams: attempts.length,
        upcomingExams: Math.max(0, exams.length - attempts.length)
      });
    } catch (error) {
      console.error('Error fetching dashboard stats:', error);
    } finally {
      setLoading(false);
    }
  };

  // const DashboardCard = ({ icon: Icon, title, count, description, color, onClick }) => (
  //   <div 
  //     className="card h-100 shadow-sm border-0 cursor-pointer transition-all duration-200 hover:shadow-lg hover:scale-105"
  //     onClick={onClick}
  //     style={{ cursor: 'pointer' }}
  //   >
  //     <div className="card-body d-flex flex-column align-items-center text-center p-4">
  //       <div 
  //         className="rounded-circle d-flex align-items-center justify-content-center mb-3"
  //         style={{ 
  //           width: '60px', 
  //           height: '60px', 
  //           backgroundColor: color,
  //           color: 'white'
  //         }}
  //       >
  //         <Icon size={28} />
  //       </div>
  //       <h5 className="card-title mb-2 fw-bold">{title}</h5>
  //       <div className="display-6 fw-bold text-primary mb-2">
  //         {loading ? '...' : count}
  //       </div>
  //       <p className="card-text text-muted small mb-0">{description}</p>
  //     </div>
  //   </div>
  // );

  const DashboardCard = ({ icon: Icon, title, count, description, color, onClick }) => (
  <div
    className="card h-100 shadow-lg border cursor-pointer transition-all duration-300 hover:shadow-xl hover:scale-110 rounded-3"
    onClick={onClick}
    style={{
      cursor: 'pointer',
      transition: 'transform 0.3s ease, box-shadow 0.3s ease, background-color 0.3s ease',
      backgroundColor: 'white', // Initial background color
         transform: 'translateY(-4px)',
         boxShadow:'0 8px 25px rgba(0,0,0,0.1) !important'
         
    }}

    

       
  >

    
    <div className="card-body d-flex flex-column align-items-center text-center p-4">
      <div
        className="rounded-circle d-flex align-items-center justify-content-center mb-3"
        style={{
          width: '60px',
          height: '60px',
          backgroundColor: color,
          color: 'white'
        }}
      >
        <Icon size={28} />
      </div>
      <h5 className="card-title mb-2 fw-bold">{title}</h5>
      <div className="display-6 fw-bold text-primary mb-2">
        {loading ? '...' : count}
      </div>
      <p className="card-text text-muted small mb-0">{description}</p>
    </div>
  </div>
);



const dashboardItems = [
  {
    icon: FileText,
    title: 'Application Form',
    description: 'Upload and manage your academic credentials',
    color: '#6f42c1',
    onClick: () => navigate('/dashboard/submit')
  },
  {
    icon: ClipboardList,
    title: 'View Applications',
    description: 'Submissions awaiting review',
    color: '#fd7e14',
    onClick: () => navigate('/dashboard/status')
  },
  {
    icon: ClipboardCheck,
    title: 'Pre interview Form',
    description: 'Successfully verified credentials',
    color: '#198754',
    onClick: () => navigate('/dashboard/status')
  },
  {
    icon: BookOpen,
    title: 'Computer Based Tests',
    description: 'Exams you can take',
    color: '#0d6efd',
    onClick: () => navigate('/dashboard/exams')
  },
  {
    icon: Settings,
    title: 'Settings',
    description: 'Settings and Profile management',
    color: '#dc3545',
    onClick: () => navigate('/dashboard/results')
  },
  {
    icon: KeyRound,
    title: 'Change Password',
    description: 'Manage your account security',
    color: '#20c997',
    onClick: () => navigate('/change-password')
  }
];


  return (
    <div>
      {/* Header */}
      <div className="d-flex justify-content-between align-items-center mb-4 mt-5">
        <div>
          <p className="mb-1">Welcome</p>
          <h3>{user?.firstname} {user?.lastname}!</h3>
          <p className="text-muted mb-0">{user?.email}</p>
        </div>
      </div>

      {/* Dashboard Cards Grid */}
      <div className="row g-4">
        {dashboardItems.map((item, index) => (
          <div key={index} className="col-md-6 col-lg-4">
            <DashboardCard {...item} />
          </div>
        ))}
      </div>
    </div>
  );
};

export default DashboardOverview;