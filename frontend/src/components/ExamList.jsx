// import React, { useState, useEffect } from 'react';
// import axios from 'axios';
// import { useNavigate } from 'react-router-dom';

// const API_BASE_URL = 'http://localhost:5000/api';

// const ExamList = ({ token }) => {
//   const [exams, setExams] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const navigate = useNavigate();

//   useEffect(() => {
//     const fetchExams = async () => {
//       try {
//         const response = await axios.get(`${API_BASE_URL}/exams`, {
//           headers: { Authorization: `Bearer ${token}` }
//         });
//         setExams(response.data.exams);
//       } catch (error) {
//         console.error('Error fetching exams:', error);
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchExams();
//   }, [token]);

//   const handleStartExam = (examId) => {
//     navigate(`/exams/${examId}/instructions`);
//   };

//   return (
//     <div className="card">
//       <div className="card-header">
//         <h5>Available Exams</h5>
//       </div>
//       <div className="card-body">
//         {loading ? (
//           <div className="text-center py-4">
//             <div className="spinner-border" role="status">
//               <span className="visually-hidden">Loading...</span>
//             </div>
//           </div>
//         ) : exams.length === 0 ? (
//           <div className="text-center py-4">
//             <p className="text-muted">No exams available today</p>
//           </div>
//         ) : (
//           <div className="list-group">
//             {exams.map((exam) => (
//               <button key={exam.id} className="list-group-item list-group-item-action" onClick={() => handleStartExam(exam.id)}>
//                 {exam.title}
//               </button>
//             ))}
//           </div>
//         )}
//       </div>
//     </div>
//   );
// };

// export default ExamList;


// import React, { useState, useEffect } from 'react';
// import axios from 'axios';
// import { useNavigate } from 'react-router-dom';
// import { 
//   BookOpen, 
//   Clock, 
//   Users, 
//   ChevronRight, 
//   Loader2, 
//   GraduationCap, 
//   Calendar,
//   Play,
//   AlertCircle,
//   RefreshCw,
//   Star
// } from 'lucide-react';

// const API_BASE_URL = 'http://localhost:5000/api';

// const ExamList = ({ token }) => {
//   const [exams, setExams] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(null);
//   const navigate = useNavigate();

//   const fetchExams = async () => {
//     try {
//       setLoading(true);
//       setError(null);
//       const response = await axios.get(`${API_BASE_URL}/exams`, {
//         headers: { Authorization: `Bearer ${token}` }
//       });
//       setExams(response.data.exams);
//     } catch (error) {
//       console.error('Error fetching exams:', error);
//       setError('Failed to load exams. Please try again.');
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     if (token) {
//       fetchExams();
//     }
//   }, [token]);

//   const handleStartExam = (examId) => {
//     navigate(`/exams/${examId}/instructions`);
//   };

//   const formatDate = (dateString) => {
//     return new Date(dateString).toLocaleDateString('en-US', {
//       month: 'short',
//       day: 'numeric',
//       hour: '2-digit',
//       minute: '2-digit'
//     });
//   };

//   if (loading) {
//     return (
//       <div className="container-fluid py-5">
//         <div className="row justify-content-center">
//           <div className="col-md-8 col-lg-6">
//             <div className="card border-0 shadow-sm">
//               <div className="card-body text-center py-5">
//                 <Loader2 className="text-primary mb-3" size={48} style={{ animation: 'spin 1s linear infinite' }} />
//                 <h5 className="text-muted mb-2">Loading Available Exams</h5>
//                 <p className="text-muted small mb-0">Please wait while we fetch your examinations...</p>
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>
//     );
//   }

//   if (error) {
//     return (
//       <div className="container-fluid py-5">
//         <div className="row justify-content-center">
//           <div className="col-md-8 col-lg-6">
//             <div className="card border-0 shadow-sm">
//               <div className="card-body text-center py-5">
//                 <AlertCircle className="text-danger mb-3" size={48} />
//                 <h5 className="text-danger mb-2">Connection Error</h5>
//                 <p className="text-muted mb-4">{error}</p>
//                 <button 
//                   className="btn btn-outline-primary"
//                   onClick={fetchExams}
//                 >
//                   <RefreshCw className="me-2" size={16} />
//                   Try Again
//                 </button>
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>
//     );
//   }

//   return (
//     <div className="container-fluid py-4">
//       {/* Header Section */}
//       <div className="row mb-4">
//         <div className="col-12">
//           <div className="d-flex align-items-center justify-content-between">
//             <div className="d-flex align-items-center">
//               <div className="bg-primary-subtle rounded-circle p-3 me-3">
//                 <GraduationCap className="text-primary" size={32} />
//               </div>
//               <div>
//                 <h2 className="mb-1 text-dark">Available Examinations</h2>
//                 <p className="text-muted mb-0">Select an exam to begin your assessment</p>
//               </div>
//             </div>
//             <button 
//               className="btn btn-outline-primary"
//               onClick={fetchExams}
//               disabled={loading}
//             >
//               <RefreshCw className="me-2" size={16} />
//               Refresh
//             </button>
//           </div>
//         </div>
//       </div>

//       {exams.length === 0 ? (
//         <div className="row justify-content-center">
//           <div className="col-md-8 col-lg-6">
//             <div className="card border-0 shadow-sm">
//               <div className="card-body text-center py-5">
//                 <div className="bg-light rounded-circle d-inline-flex align-items-center justify-content-center mb-4" 
//                      style={{width: '80px', height: '80px'}}>
//                   <BookOpen className="text-muted" size={36} />
//                 </div>
//                 <h4 className="text-muted mb-3">No Exams Available</h4>
//                 <p className="text-muted mb-4">There are currently no examinations scheduled for today. Please check back later or contact your administrator.</p>
//                 <div className="d-flex justify-content-center gap-3">
//                   <button className="btn btn-outline-primary" onClick={fetchExams}>
//                     <RefreshCw className="me-2" size={16} />
//                     Check Again
//                   </button>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>
//       ) : (
//         <div className="row g-4">
//           {exams.map((exam, index) => (
//             <div key={exam.id} className="col-lg-6 col-xl-4">
//               <div className="card border-0 shadow-sm h-100 exam-card">
//                 <div className="card-body p-4">
//                   {/* Exam Header */}
//                   <div className="d-flex align-items-start justify-content-between mb-3">
//                     <div className="bg-primary-subtle rounded-circle p-2">
//                       <BookOpen className="text-primary" size={20} />
//                     </div>
//                     <span className="badge bg-success-subtle text-success border border-success-subtle">
//                       Available
//                     </span>
//                   </div>

//                   {/* Exam Title */}
//                   <h5 className="card-title mb-3 text-dark fw-semibold">
//                     {exam.title || `Examination ${index + 1}`}
//                   </h5>

//                   {/* Exam Details */}
//                   <div className="mb-4">
//                     <div className="d-flex align-items-center mb-2">
//                       <Clock className="text-muted me-2" size={16} />
//                       <small className="text-muted">Duration:</small>
//                       <span className="ms-auto fw-medium">
//                         {exam.duration ? `${exam.duration} minutes` : 'Not specified'}
//                       </span>
//                     </div>
                    
//                     {exam.total_questions && (
//                       <div className="d-flex align-items-center mb-2">
//                         <Users className="text-muted me-2" size={16} />
//                         <small className="text-muted">Questions:</small>
//                         <span className="ms-auto fw-medium">{exam.total_questions}</span>
//                       </div>
//                     )}

//                     {exam.created_at && (
//                       <div className="d-flex align-items-center mb-2">
//                         <Calendar className="text-muted me-2" size={16} />
//                         <small className="text-muted">Created:</small>
//                         <span className="ms-auto fw-medium">{formatDate(exam.created_at)}</span>
//                       </div>
//                     )}
//                   </div>

//                   {/* Exam Description */}
//                   {exam.description && (
//                     <div className="bg-light rounded p-3 mb-4">
//                       <p className="mb-0 small text-muted">
//                         {exam.description.length > 100 
//                           ? `${exam.description.substring(0, 100)}...` 
//                           : exam.description
//                         }
//                       </p>
//                     </div>
//                   )}

//                   {/* Action Button */}
//                   <div className="d-grid">
//                     <button 
//                       className="btn btn-primary btn-lg d-flex align-items-center justify-content-center"
//                       onClick={() => handleStartExam(exam.id)}
//                     >
//                       <Play className="me-2" size={18} />
//                       Start Examination
//                       <ChevronRight className="ms-auto" size={18} />
//                     </button>
//                   </div>
//                 </div>

//                 {/* Card Footer with additional info */}
//                 <div className="card-footer bg-transparent border-0 pt-0 px-4 pb-4">
//                   <div className="d-flex align-items-center justify-content-between">
//                     <small className="text-muted d-flex align-items-center">
//                       <Star className="me-1" size={12} />
//                       Good luck!
//                     </small>
//                     <small className="text-muted">
//                       #{exam.id}
//                     </small>
//                   </div>
//                 </div>
//               </div>
//             </div>
//           ))}
//         </div>
//       )}

//       {/* Statistics Section */}
//       {exams.length > 0 && (
//         <div className="row mt-5">
//           <div className="col-12">
//             <div className="card border-0 bg-primary-subtle">
//               <div className="card-body py-3">
//                 <div className="row text-center">
//                   <div className="col-md-4">
//                     <div className="d-flex align-items-center justify-content-center">
//                       <BookOpen className="text-primary me-2" size={20} />
//                       <div>
//                         <div className="fw-bold text-primary">{exams.length}</div>
//                         <small className="text-muted">Available Exams</small>
//                       </div>
//                     </div>
//                   </div>
//                   <div className="col-md-4">
//                     <div className="d-flex align-items-center justify-content-center">
//                       <Clock className="text-primary me-2" size={20} />
//                       <div>
//                         <div className="fw-bold text-primary">Ready</div>
//                         <small className="text-muted">Status</small>
//                       </div>
//                     </div>
//                   </div>
//                   <div className="col-md-4">
//                     <div className="d-flex align-items-center justify-content-center">
//                       <GraduationCap className="text-primary me-2" size={20} />
//                       <div>
//                         <div className="fw-bold text-primary">Begin</div>
//                         <small className="text-muted">When Ready</small>
//                       </div>
//                     </div>
//                   </div>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>
//       )}

//       <style jsx>{`
//         @keyframes spin {
//           from { transform: rotate(0deg); }
//           to { transform: rotate(360deg); }
//         }
        
//         .exam-card {
//           transition: all 0.3s ease;
//           cursor: pointer;
//         }
        
//         .exam-card:hover {
//           transform: translateY(-4px);
//           box-shadow: 0 8px 25px rgba(0,0,0,0.1) !important;
//         }
        
//         .btn:focus {
//           box-shadow: 0 0 0 0.2rem rgba(13, 110, 253, 0.25);
//         }
        
//         .bg-primary-subtle {
//           background-color: rgba(13, 110, 253, 0.1) !important;
//         }
        
//         .bg-success-subtle {
//           background-color: rgba(25, 135, 84, 0.1) !important;
//         }
        
//         .text-success {
//           color: #198754 !important;
//         }
        
//         .border-success-subtle {
//           border-color: rgba(25, 135, 84, 0.3) !important;
//         }
//       `}</style>
//     </div>
//   );
// };

// export default ExamList;
 
import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { 
  BookOpen, 
  Clock, 
  Users, 
  ChevronRight, 
  Loader2, 
  GraduationCap, 
  Calendar,
  Play,
  AlertCircle,
  RefreshCw,
  Star,
  Lock,
  Shield
} from 'lucide-react';

const API_BASE_URL = 'http://localhost:5000/api';

const ExamList = ({ token }) => { // Removed userId prop since we'll get it from token
  const [exams, setExams] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [activationStatus, setActivationStatus] = useState({
    examActivated: false,
    interviewActivated: false,
    loading: true
  });
  const navigate = useNavigate();

  const fetchActivationStatus = async () => {
    try {
      // Updated to use the route without userId parameter
      const response = await axios.get(`${API_BASE_URL}/check-activation-status`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      
      console.log('Activation status received:', response.data); // Debug log
      
      setActivationStatus({
        ...response.data,
        loading: false
      });
    } catch (error) {
      console.error('Error fetching activation status:', error);
      setActivationStatus({
        examActivated: false,
        interviewActivated: false,
        loading: false
      });
    }
  };

  const fetchExams = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await axios.get(`${API_BASE_URL}/exams`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setExams(response.data.exams);
    } catch (error) {
      console.error('Error fetching exams:', error);
      setError('Failed to load exams. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (token) {
      fetchActivationStatus();
      fetchExams();
    }
  }, [token]);

  const handleStartExam = (examId) => {
    if (!activationStatus.examActivated) {
      return; // Prevent navigation if not activated
    }
    navigate(`/exams/${examId}/instructions`);
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  if (loading || activationStatus.loading) {
    return (
      <div className="container-fluid py-5">
        <div className="row justify-content-center">
          <div className="col-md-8 col-lg-6">
            <div className="card border-0 shadow-sm">
              <div className="card-body text-center py-5">
                <Loader2 className="text-primary mb-3" size={48} style={{ animation: 'spin 1s linear infinite' }} />
                <h5 className="text-muted mb-2">Loading Available Exams</h5>
                <p className="text-muted small mb-0">Please wait while we fetch your examinations...</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="container-fluid py-5">
        <div className="row justify-content-center">
          <div className="col-md-8 col-lg-6">
            <div className="card border-0 shadow-sm">
              <div className="card-body text-center py-5">
                <AlertCircle className="text-danger mb-3" size={48} />
                <h5 className="text-danger mb-2">Connection Error</h5>
                <p className="text-muted mb-4">{error}</p>
                <button 
                  className="btn btn-outline-primary"
                  onClick={() => {
                    fetchExams();
                    fetchActivationStatus();
                  }}
                >
                  <RefreshCw className="me-2" size={16} />
                  Try Again
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Show activation status message if exams are not activated
  if (!activationStatus.examActivated && exams.length > 0) {
    return (
      <div className="container-fluid py-4">
        {/* Header Section */}
        <div className="row mb-4">
          <div className="col-12">
            <div className="d-flex align-items-center justify-content-between">
              <div className="d-flex align-items-center">
                <div className="bg-warning-subtle rounded-circle p-3 me-3">
                  <Lock className="text-warning" size={32} />
                </div>
                <div>
                  <h2 className="mb-1 text-dark">Examinations Not Activated</h2>
                  <p className="text-muted mb-0">Waiting for administrator approval</p>
                </div>
              </div>
              <button 
                className="btn btn-outline-primary"
                onClick={() => {
                  fetchExams();
                  fetchActivationStatus();
                }}
              >
                <RefreshCw className="me-2" size={16} />
                Check Status
              </button>
            </div>
          </div>
        </div>

        {/* Activation Status Card */}
        <div className="row justify-content-center">
          <div className="col-md-8 col-lg-6">
            <div className="card border-0 shadow-sm">
              <div className="card-body text-center py-5">
                <div className="bg-warning-subtle rounded-circle d-inline-flex align-items-center justify-content-center mb-4" 
                     style={{width: '80px', height: '80px'}}>
                  <Shield className="text-warning" size={36} />
                </div>
                <h4 className="text-warning mb-3">Exams Pending Activation</h4>
                <p className="text-muted mb-4">
                  Your examinations are currently disabled by the administrator. 
                  Please contact your administrator or wait for activation to access your exams.
                </p>
                <div className="alert alert-info mb-4">
                  <div className="d-flex align-items-center">
                    <AlertCircle className="me-2" size={16} />
                    <small>
                      <strong>Status:</strong> {exams.length} exam(s) available but not activated
                    </small>
                  </div>
                </div>
                <div className="d-flex justify-content-center gap-3">
                  <button 
                    className="btn btn-outline-primary" 
                    onClick={() => {
                      fetchExams();
                      fetchActivationStatus();
                    }}
                  >
                    <RefreshCw className="me-2" size={16} />
                    Check Again
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="container-fluid py-4">
      {/* Header Section */}
      <div className="row mb-4">
        <div className="col-12">
          <div className="d-flex align-items-center justify-content-between">
            <div className="d-flex align-items-center">
              <div className="bg-primary-subtle rounded-circle p-3 me-3">
                <GraduationCap className="text-primary" size={32} />
              </div>
              <div>
                <h2 className="mb-1 text-dark">Available Examinations</h2>
                <p className="text-muted mb-0">Select an exam to begin your assessment</p>
              </div>
            </div>
            <button 
              className="btn btn-outline-primary"
              onClick={() => {
                fetchExams();
                fetchActivationStatus();
              }}
              disabled={loading}
            >
              <RefreshCw className="me-2" size={16} />
              Refresh
            </button>
          </div>
        </div>
      </div>

      {/* Activation Status Banner */}
      {activationStatus.examActivated && (
        <div className="row mb-4">
          <div className="col-12">
            <div className="alert alert-success border-0 shadow-sm">
              <div className="d-flex align-items-center">
                <Shield className="me-2" size={16} />
                <small className="mb-0">
                  <strong>Status:</strong> Examinations are activated and ready to start
                </small>
              </div>
            </div>
          </div>
        </div>
      )}

      {exams.length === 0 ? (
        <div className="row justify-content-center">
          <div className="col-md-8 col-lg-6">
            <div className="card border-0 shadow-sm">
              <div className="card-body text-center py-5">
                <div className="bg-light rounded-circle d-inline-flex align-items-center justify-content-center mb-4" 
                     style={{width: '80px', height: '80px'}}>
                  <BookOpen className="text-muted" size={36} />
                </div>
                <h4 className="text-muted mb-3">No Exams Available</h4>
                <p className="text-muted mb-4">There are currently no examinations scheduled for today. Please check back later or contact your administrator.</p>
                <div className="d-flex justify-content-center gap-3">
                  <button 
                    className="btn btn-outline-primary" 
                    onClick={() => {
                      fetchExams();
                      fetchActivationStatus();
                    }}
                  >
                    <RefreshCw className="me-2" size={16} />
                    Check Again
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="row g-4">
          {exams.map((exam, index) => (
            <div key={exam.id} className="col-lg-6 col-xl-4">
              <div className={`card border-0 shadow-sm h-100 exam-card ${!activationStatus.examActivated ? 'disabled-card' : ''}`}>
                <div className="card-body p-4">
                  {/* Exam Header */}
                  <div className="d-flex align-items-start justify-content-between mb-3">
                    <div className={`${activationStatus.examActivated ? 'bg-primary-subtle' : 'bg-secondary'} rounded-circle p-2`}>
                      <BookOpen className={`${activationStatus.examActivated ? 'text-primary' : 'text-muted'}`} size={20} />
                    </div>
                    <span className={`badge ${activationStatus.examActivated ? 'bg-success-subtle text-success border border-success-subtle' : 'bg-secondary text-white'}`}>
                      {activationStatus.examActivated ? 'Available' : 'Locked'}
                    </span>
                  </div>

                  {/* Exam Title */}
                  <h5 className={`card-title mb-3 fw-semibold ${activationStatus.examActivated ? 'text-dark' : 'text-muted'}`}>
                    {exam.title || `Examination ${index + 1}`}
                  </h5>

                  {/* Exam Details */}
                  <div className="mb-4">
                    <div className="d-flex align-items-center mb-2">
                      <Clock className="text-muted me-2" size={16} />
                      <small className="text-muted">Duration:</small>
                      <span className="ms-auto fw-medium">
                        {exam.duration ? `${exam.duration} minutes` : 'Not specified'}
                      </span>
                    </div>
                    
                    {exam.total_questions && (
                      <div className="d-flex align-items-center mb-2">
                        <Users className="text-muted me-2" size={16} />
                        <small className="text-muted">Questions:</small>
                        <span className="ms-auto fw-medium">{exam.total_questions}</span>
                      </div>
                    )}

                    {exam.created_at && (
                      <div className="d-flex align-items-center mb-2">
                        <Calendar className="text-muted me-2" size={16} />
                        <small className="text-muted">Created:</small>
                        <span className="ms-auto fw-medium">{formatDate(exam.created_at)}</span>
                      </div>
                    )}
                  </div>

                  {/* Exam Description */}
                  {exam.description && (
                    <div className="bg-light rounded p-3 mb-4">
                      <p className="mb-0 small text-muted">
                        {exam.description.length > 100 
                          ? `${exam.description.substring(0, 100)}...` 
                          : exam.description
                        }
                      </p>
                    </div>
                  )}

                  {/* Action Button */}
                  <div className="d-grid">
                    <button 
                      className={`btn btn-lg d-flex align-items-center justify-content-center ${
                        activationStatus.examActivated 
                          ? 'btn-primary' 
                          : 'btn-outline-secondary'
                      }`}
                      onClick={() => handleStartExam(exam.id)}
                      disabled={!activationStatus.examActivated}
                    >
                      {activationStatus.examActivated ? (
                        <>
                          <Play className="me-2" size={18} />
                          Start Examination
                          <ChevronRight className="ms-auto" size={18} />
                        </>
                      ) : (
                        <>
                          <Lock className="me-2" size={18} />
                          Locked by Admin
                        </>
                      )}
                    </button>
                  </div>
                </div>

                {/* Card Footer with additional info */}
                <div className="card-footer bg-transparent border-0 pt-0 px-4 pb-4">
                  <div className="d-flex align-items-center justify-content-between">
                    <small className={`d-flex align-items-center ${activationStatus.examActivated ? 'text-muted' : 'text-secondary'}`}>
                      <Star className="me-1" size={12} />
                      {activationStatus.examActivated ? 'Good luck!' : 'Contact admin'}
                    </small>
                    <small className="text-muted">
                      #{exam.id}
                    </small>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Statistics Section */}
      {exams.length > 0 && (
        <div className="row mt-5">
          <div className="col-12">
            <div className={`card border-0 ${activationStatus.examActivated ? 'bg-primary-subtle' : 'bg-secondary-subtle'}`}>
              <div className="card-body py-3">
                <div className="row text-center">
                  <div className="col-md-4">
                    <div className="d-flex align-items-center justify-content-center">
                      <BookOpen className={`me-2 ${activationStatus.examActivated ? 'text-primary' : 'text-secondary'}`} size={20} />
                      <div>
                        <div className={`fw-bold ${activationStatus.examActivated ? 'text-primary' : 'text-secondary'}`}>{exams.length}</div>
                        <small className="text-muted">Available Exams</small>
                      </div>
                    </div>
                  </div>
                  <div className="col-md-4">
                    <div className="d-flex align-items-center justify-content-center">
                      {activationStatus.examActivated ? (
                        <Clock className="text-primary me-2" size={20} />
                      ) : (
                        <Lock className="text-secondary me-2" size={20} />
                      )}
                      <div>
                        <div className={`fw-bold ${activationStatus.examActivated ? 'text-primary' : 'text-secondary'}`}>
                          {activationStatus.examActivated ? 'Ready' : 'Locked'}
                        </div>
                        <small className="text-muted">Status</small>
                      </div>
                    </div>
                  </div>
                  <div className="col-md-4">
                    <div className="d-flex align-items-center justify-content-center">
                      <GraduationCap className={`me-2 ${activationStatus.examActivated ? 'text-primary' : 'text-secondary'}`} size={20} />
                      <div>
                        <div className={`fw-bold ${activationStatus.examActivated ? 'text-primary' : 'text-secondary'}`}>
                          {activationStatus.examActivated ? 'Begin' : 'Wait'}
                        </div>
                        <small className="text-muted">
                          {activationStatus.examActivated ? 'When Ready' : 'For Admin'}
                        </small>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      <style jsx>{`
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        
        .exam-card {
          transition: all 0.3s ease;
          cursor: pointer;
        }
        
        .exam-card:hover {
          transform: translateY(-4px);
          box-shadow: 0 8px 25px rgba(0,0,0,0.1) !important;
        }
        
        .disabled-card {
          opacity: 0.7;
          cursor: not-allowed;
        }
        
        .disabled-card:hover {
          transform: none;
          box-shadow: none !important;
        }
        
        .btn:focus {
          box-shadow: 0 0 0 0.2rem rgba(13, 110, 253, 0.25);
        }
        
        .bg-primary-subtle {
          background-color: rgba(13, 110, 253, 0.1) !important;
        }
        
        .bg-success-subtle {
          background-color: rgba(25, 135, 84, 0.1) !important;
        }
        
        .bg-warning-subtle {
          background-color: rgba(255, 193, 7, 0.1) !important;
        }
        
        .bg-secondary-subtle {
          background-color: rgba(108, 117, 125, 0.1) !important;
        }
        
        .text-success {
          color: #198754 !important;
        }
        
        .text-warning {
          color: #ffc107 !important;
        }
        
        .border-success-subtle {
          border-color: rgba(25, 135, 84, 0.3) !important;
        }
      `}</style>
    </div>
  );
};

export default ExamList;