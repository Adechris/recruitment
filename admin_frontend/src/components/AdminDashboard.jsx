// import React, { useState, useEffect } from 'react';
// import axios from 'axios';
// import { useNavigate } from 'react-router-dom';

// const API_BASE_URL = 'http://localhost:5000/api';

// const AdminDashboard = ({ admin, token }) => {
//   const [submissions, setSubmissions] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [filter, setFilter] = useState('all');
//   const navigate = useNavigate();

//   useEffect(() => {
//     fetchSubmissions();
//   }, []);

//   const fetchSubmissions = async () => {
//     try {
//       setLoading(true);
//       const response = await axios.get(`${API_BASE_URL}/admin/submissions`, {
//         headers: { Authorization: `Bearer ${token}` }
//       });
//       setSubmissions(response.data.submissions);
//     } catch (error) {
//       console.error('Error fetching submissions:', error);
//     } finally {
//       setLoading(false);
//     }
//   };

//   const getStatusBadge = (status) => {
//     const badges = {
//       pending: 'bg-warning text-dark',
//       approved: 'bg-success',
//       rejected: 'bg-danger'
//     };
//     return badges[status] || 'bg-secondary';
//   };

//   const filteredSubmissions = submissions.filter(submission => {
//     if (filter === 'all') return true;
//     return submission.status === filter;
//   });

//   const stats = {
//     total: submissions.length,
//     pending: submissions.filter(s => s.status === 'pending').length,
//     approved: submissions.filter(s => s.status === 'approved').length,
//     rejected: submissions.filter(s => s.status === 'rejected').length
//   };

//   const handleViewDetails = (submissionId) => {
//     navigate(`/submission/${submissionId}`);
//   };

//   const downloadPDF = async (submissionId, name) => {
//     try {
//       const response = await axios.get(`${API_BASE_URL}/admin/submissions/${submissionId}/pdf`, {
//         headers: { Authorization: `Bearer ${token}` },
//         responseType: 'blob'
//       });

//       const url = window.URL.createObjectURL(new Blob([response.data]));
//       const link = document.createElement('a');
//       link.href = url;
//       link.setAttribute('download', `${name}_credentials.pdf`);
//       document.body.appendChild(link);
//       link.click();
//       link.remove();
//     } catch (error) {
//       alert('Error downloading PDF: ' + (error.response?.data?.message || 'Unknown error'));
//     }
//   };

//   return (
//     <div>
//       <div className="row mb-4">
//         <div className="col-md-3">
//           <div className="card bg-primary text-white">
//             <div className="card-body">
//               <h5 className="card-title">Total Submissions</h5>
//               <h2>{stats.total}</h2>
//             </div>
//           </div>
//         </div>
//         <div className="col-md-3">
//           <div className="card bg-warning text-dark">
//             <div className="card-body">
//               <h5 className="card-title">Pending</h5>
//               <h2>{stats.pending}</h2>
//             </div>
//           </div>
//         </div>
//         <div className="col-md-3">
//           <div className="card bg-success text-white">
//             <div className="card-body">
//               <h5 className="card-title">Approved</h5>
//               <h2>{stats.approved}</h2>
//             </div>
//           </div>
//         </div>
//         <div className="col-md-3">
//           <div className="card bg-danger text-white">
//             <div className="card-body">
//               <h5 className="card-title">Rejected</h5>
//               <h2>{stats.rejected}</h2>
//             </div>
//           </div>
//         </div>
//       </div>

//       <div className="mb-3">
//         <div className="btn-group" role="group">
//           <button
//             className={`btn ${filter === 'all' ? 'btn-primary' : 'btn-outline-primary'}`}
//             onClick={() => setFilter('all')}
//           >
//             All ({stats.total})
//           </button>
//           <button
//             className={`btn ${filter === 'pending' ? 'btn-warning' : 'btn-outline-warning'}`}
//             onClick={() => setFilter('pending')}
//           >
//             Pending ({stats.pending})
//           </button>
//           <button
//             className={`btn ${filter === 'approved' ? 'btn-success' : 'btn-outline-success'}`}
//             onClick={() => setFilter('approved')}
//           >
//             Approved ({stats.approved})
//           </button>
//           <button
//             className={`btn ${filter === 'rejected' ? 'btn-danger' : 'btn-outline-danger'}`}
//             onClick={() => setFilter('rejected')}
//           >
//             Rejected ({stats.rejected})
//           </button>
//         </div>
//       </div>

//       <div className="card">
//         <div className="card-header">
//           <h5>Submissions Management</h5>
//         </div>
//         <div className="card-body">
//           {loading ? (
//             <div className="text-center py-4">
//               <div className="spinner-border" role="status">
//                 <span className="visually-hidden">Loading...</span>
//               </div>
//             </div>
//           ) : filteredSubmissions.length === 0 ? (
//             <div className="text-center py-4">
//               <p className="text-muted">No submissions found</p>
//             </div>
//           ) : (
//             <div className="table-responsive">
//               <table className="table table-striped table-hover">
//                 <thead>
//                   <tr>
//                     <th>Name</th>
//                     <th>Email</th>
//                     <th>Phone</th>
//                     <th>School</th>
//                     <th>Status</th>
//                     <th>Submitted</th>
//                     <th>Actions</th>
//                   </tr>
//                 </thead>
//                 <tbody>
//                   {filteredSubmissions.map((submission) => (
//                     <tr key={submission.id}>
//                       <td>{submission.name}</td>
//                       <td>{submission.email}</td>
//                       <td>{submission.phone}</td>
//                       <td>{submission.school_attended}</td>
//                       <td>
//                         <span className={`badge ${getStatusBadge(submission.status)}`}>
//                           {submission.status.charAt(0).toUpperCase() + submission.status.slice(1)}
//                         </span>
//                       </td>
//                       <td>{new Date(submission.created_at).toLocaleDateString()}</td>
//                       <td>
//                         <div className="btn-group btn-group-sm">
//                           <button
//                             className="btn btn-outline-primary"
//                             onClick={() => handleViewDetails(submission.id)}
//                           >
//                             View Details
//                           </button>
//                           <button
//                             className="btn btn-outline-secondary"
//                             onClick={() => downloadPDF(submission.id, submission.name)}
//                           >
//                             Download PDF
//                           </button>
//                         </div>
//                       </td>
//                     </tr>
//                   ))}
//                 </tbody>
//               </table>
//             </div>
//           )}
//         </div>
//       </div>
//     </div>
//   );
// };

// export default AdminDashboard;
 

import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const API_BASE_URL = 'http://localhost:5000/api';

const AdminDashboard = ({ admin, token }) => {
  const [submissions, setSubmissions] = useState([]);
  const [exams, setExams] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');
  const navigate = useNavigate();

  useEffect(() => {
    fetchSubmissions();
    fetchExams();
  }, []);

  const fetchSubmissions = async () => {
    try {
      setLoading(true);
      const response = await axios.get(`${API_BASE_URL}/admin/submissions`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setSubmissions(response.data.submissions);
    } catch (error) {
      console.error('Error fetching submissions:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchExams = async () => {
    try {
      const response = await axios.get(`${API_BASE_URL}/exams`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setExams(response.data.exams);
    } catch (error) {
      console.error('Error fetching exams:', error);
    }
  };

  const toggleExamActivation = async (examId, currentStatus) => {
    try {
      const response = await axios.patch(`${API_BASE_URL}/exams/${examId}/toggle-activation`, {}, {
        headers: { Authorization: `Bearer ${token}` }
      });
      // Update the exams list with the new activation status
      setExams(exams.map(exam => exam.id === examId ? { ...exam, is_activated: response.data.isActivated } : exam));
    } catch (error) {
      console.error('Error toggling exam activation:', error);
    }
  };

  const getStatusBadge = (status) => {
    const badges = {
      pending: 'bg-warning text-dark',
      approved: 'bg-success',
      rejected: 'bg-danger'
    };
    return badges[status] || 'bg-secondary';
  };

  const filteredSubmissions = submissions.filter(submission => {
    if (filter === 'all') return true;
    return submission.status === filter;
  });

  const stats = {
    total: submissions.length,
    pending: submissions.filter(s => s.status === 'pending').length,
    approved: submissions.filter(s => s.status === 'approved').length,
    rejected: submissions.filter(s => s.status === 'rejected').length
  };

  const handleViewDetails = (submissionId) => {
    navigate(`/submission/${submissionId}`);
  };

  const downloadPDF = async (submissionId, name) => {
    try {
      const response = await axios.get(`${API_BASE_URL}/admin/submissions/${submissionId}/pdf`, {
        headers: { Authorization: `Bearer ${token}` },
        responseType: 'blob'
      });

      const url = window.URL.createObjectURL(new Blob([response.data]));
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', `${name}_credentials.pdf`);
      document.body.appendChild(link);
      link.click();
      link.remove();
    } catch (error) {
      alert('Error downloading PDF: ' + (error.response?.data?.message || 'Unknown error'));
    }
  };

  return (
    <div>
      <div className="row mb-4">
        <div className="col-md-3">
          <div className="card bg-primary text-white">
            <div className="card-body">
              <h5 className="card-title">Total Submissions</h5>
              <h2>{stats.total}</h2>
            </div>
          </div>
        </div>
        <div className="col-md-3">
          <div className="card bg-warning text-dark">
            <div className="card-body">
              <h5 className="card-title">Pending</h5>
              <h2>{stats.pending}</h2>
            </div>
          </div>
        </div>
        <div className="col-md-3">
          <div className="card bg-success text-white">
            <div className="card-body">
              <h5 className="card-title">Approved</h5>
              <h2>{stats.approved}</h2>
            </div>
          </div>
        </div>
        <div className="col-md-3">
          <div className="card bg-danger text-white">
            <div className="card-body">
              <h5 className="card-title">Rejected</h5>
              <h2>{stats.rejected}</h2>
            </div>
          </div>
        </div>
      </div>

      <div className="mb-3">
        <div className="btn-group" role="group">
          <button
            className={`btn ${filter === 'all' ? 'btn-primary' : 'btn-outline-primary'}`}
            onClick={() => setFilter('all')}
          >
            All ({stats.total})
          </button>
          <button
            className={`btn ${filter === 'pending' ? 'btn-warning' : 'btn-outline-warning'}`}
            onClick={() => setFilter('pending')}
          >
            Pending ({stats.pending})
          </button>
          <button
            className={`btn ${filter === 'approved' ? 'btn-success' : 'btn-outline-success'}`}
            onClick={() => setFilter('approved')}
          >
            Approved ({stats.approved})
          </button>
          <button
            className={`btn ${filter === 'rejected' ? 'btn-danger' : 'btn-outline-danger'}`}
            onClick={() => setFilter('rejected')}
          >
            Rejected ({stats.rejected})
          </button>
        </div>
      </div>

      <div className="card mb-4">
        <div className="card-header">
          <h5>Exam Activation Management</h5>
        </div>
        <div className="card-body">
          <div className="table-responsive">
            <table className="table table-striped table-hover">
              <thead>
                <tr>
                  <th>Exam Title</th>
                  <th>Activation Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {exams.map((exam) => (
                  <tr key={exam.id}>
                    <td>{exam.title}</td>
                    <td>{exam.is_activated ? 'Activated' : 'Deactivated'}</td>
                    <td>
                      <button
                        className="btn btn-sm btn-toggle"
                        onClick={() => toggleExamActivation(exam.id, exam.is_activated)}
                      >
                        {exam.is_activated ? 'Deactivate' : 'Activate'}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      <div className="card">
        <div className="card-header">
          <h5>Submissions Management</h5>
        </div>
        <div className="card-body">
          {loading ? (
            <div className="text-center py-4">
              <div className="spinner-border" role="status">
                <span className="visually-hidden">Loading...</span>
              </div>
            </div>
          ) : filteredSubmissions.length === 0 ? (
            <div className="text-center py-4">
              <p className="text-muted">No submissions found</p>
            </div>
          ) : (
            <div className="table-responsive">
              <table className="table table-striped table-hover">
                <thead>
                  <tr>
                    <th>Name</th>
                    <th>Email</th>
                    <th>Phone</th>
                    <th>School</th>
                    <th>Status</th>
                    <th>Submitted</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredSubmissions.map((submission) => (
                    <tr key={submission.id}>
                      <td>{submission.name}</td>
                      <td>{submission.email}</td>
                      <td>{submission.phone}</td>
                      <td>{submission.school_attended}</td>
                      <td>
                        <span className={`badge ${getStatusBadge(submission.status)}`}>
                          {submission.status.charAt(0).toUpperCase() + submission.status.slice(1)}
                        </span>
                      </td>
                      <td>{new Date(submission.created_at).toLocaleDateString()}</td>
                      <td>
                        <div className="btn-group btn-group-sm">
                          <button
                            className="btn btn-outline-primary"
                            onClick={() => handleViewDetails(submission.id)}
                          >
                            View Details
                          </button>
                          <button
                            className="btn btn-outline-secondary"
                            onClick={() => downloadPDF(submission.id, submission.name)}
                          >
                            Download PDF
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
