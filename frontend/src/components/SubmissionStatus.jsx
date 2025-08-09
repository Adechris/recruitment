 
// import React, { useState, useEffect, useRef } from 'react';
// import axios from 'axios';
// import { 
//   Eye, 
//   Edit3, 
//   CheckCircle, 
//   XCircle, 
//   Clock, 
//   Upload, 
//   User, 
//   Mail, 
//   Phone, 
//   GraduationCap,
//   FileText,
//   X,
//   Loader2,
//   AlertTriangle,
//   Calendar,
//   MessageSquare,
//   Award,
//   RefreshCw,
//   Camera,
//   Download
// } from 'lucide-react';

// const API_BASE_URL = 'http://localhost:5000/api/users';

// const SubmissionStatus = ({ token }) => {
//   const [submissions, setSubmissions] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(null);
//   const [editingSubmission, setEditingSubmission] = useState(null);
//   const [updating, setUpdating] = useState(false);
//   const [formData, setFormData] = useState({
//     name: '',
//     phone: '',
//     email: '',
//     school_attended: '',
//     image_base64: '',
//     credentials: null
//   });

//   const fetchSubmissions = async () => {
//     try {
//       setLoading(true);
//       const response = await axios.get(`${API_BASE_URL}/submissions`, {
//         headers: { Authorization: `Bearer ${token}` }
//       });
//       setSubmissions(response.data.submissions);
//       setError(null);
//     } catch (error) {
//       console.error('Error fetching submissions:', error);
//       setError('Failed to fetch submissions. Please try again later.');
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     if (token) {
//       fetchSubmissions();
//     }
//   }, [token]);

//   const handleEdit = (submission) => {
//     setEditingSubmission(submission);
//     setFormData({
//       name: submission.name,
//       phone: submission.phone,
//       email: submission.email,
//       school_attended: submission.school_attended,
//       image_base64: submission.image_base64,
//       credentials: null
//     });
//   };

//   const handleInputChange = (e) => {
//     const { name, value } = e.target;
//     setFormData((prev) => ({ ...prev, [name]: value }));
//   };

//   const handleFileChange = (e) => {
//     const file = e.target.files[0];
//     if (file) {
//       setFormData(prev => ({ ...prev, credentials: file }));
//     }
//   };

// const handleImageChange = (e) => {
//   const file = e.target.files[0];
//   if (file) {
//     if (file.size > 5 * 1024 * 1024) {
//       setError('File size too large. Maximum 5MB allowed.');
//       return;
//     }
//     if (!file.type.startsWith('image/')) {
//       setError('Please select a valid image file.');
//       return;
//     }
//     const reader = new FileReader();
//     reader.onload = (e) => {
//       const base64 = e.target.result;
//       setFormData(prev => ({ ...prev, image_base64: base64 }));
//     };
//     reader.readAsDataURL(file);
//   }
// };
// const fileInputRef = useRef(null);
//   const handleSubmit = async () => {
//     setUpdating(true);
    
//     const formDataToSend = new FormData();
//     formDataToSend.append('name', formData.name);
//     formDataToSend.append('phone', formData.phone);
//     formDataToSend.append('email', formData.email);
//     formDataToSend.append('school_attended', formData.school_attended);
//     formDataToSend.append('image_base64', formData.image_base64);
    
//     if (formData.credentials) {
//       formDataToSend.append('credentials', formData.credentials);
//     }
    
//     try {
//       const response = await axios.put(`${API_BASE_URL}/submissions/${editingSubmission.id}`, formDataToSend, {
//         headers: {
//           Authorization: `Bearer ${token}`,
//           'Content-Type': 'multipart/form-data'
//         }
//       });
      
//       // Success notification
//       const successAlert = document.createElement('div');
//       successAlert.className = 'alert alert-success alert-dismissible fade show position-fixed';
//       successAlert.style.cssText = 'top: 20px; right: 20px; z-index: 9999; min-width: 300px;';
//       successAlert.innerHTML = `
//         <div class="d-flex align-items-center">
//           <div class="me-2">✓</div>
//           ${response.data.message}
//           <button type="button" class="btn-close ms-auto" onclick="this.parentElement.parentElement.remove()"></button>
//         </div>
//       `;
//       document.body.appendChild(successAlert);
//       setTimeout(() => successAlert.remove(), 5000);
      
//       await fetchSubmissions();
//       setEditingSubmission(null);
//     } catch (error) {
//       console.error('Error updating submission:', error);
//       setError('Failed to update submission. Please try again later.');
//     } finally {
//       setUpdating(false);
//     }
//   };

//   const getStatusColor = (status) => {
//     switch (status) {
//       case 'approved': return 'success';
//       case 'rejected': return 'danger';
//       default: return 'warning';
//     }
//   };

//   const getStatusIcon = (status) => {
//     switch (status) {
//       case 'approved': return <CheckCircle className="text-success" size={20} />;
//       case 'rejected': return <XCircle className="text-danger" size={20} />;
//       default: return <Clock className="text-warning" size={20} />;
//     }
//   };

//   const formatDate = (dateString) => {
//     return new Date(dateString).toLocaleDateString('en-US', {
//       year: 'numeric',
//       month: 'long',
//       day: 'numeric',
//       hour: '2-digit',
//       minute: '2-digit'
//     });
//   };

//   if (loading) {
//     return (
//       <div className="d-flex justify-content-center align-items-center min-vh-100">
//         <div className="text-center">
//           <Loader2 className="text-primary mb-3" size={48} style={{ animation: 'spin 1s linear infinite' }} />
//           <h5 className="text-muted">Loading your profile...</h5>
//         </div>
//       </div>
//     );
//   }

//   if (error) {
//     return (
//       <div className="container py-5">
//         <div className="row justify-content-center">
//           <div className="col-md-6">
//             <div className="alert alert-danger shadow-sm border-0" role="alert">
//               <div className="d-flex align-items-center">
//                 <AlertTriangle className="me-3 text-danger" size={24} />
//                 <div>
//                   <h6 className="alert-heading mb-1">Connection Error</h6>
//                   <p className="mb-0">{error}</p>
//                 </div>
//               </div>
//               <hr />
//               <button 
//                 className="btn btn-outline-danger btn-sm"
//                 onClick={fetchSubmissions}
//               >
//                 <RefreshCw className="me-2" size={16} />
//                 Try Again
//               </button>
//             </div>
//           </div>
//         </div>
//       </div>
//     );
//   }

//   return (
//     <div className="container-fluid py-4">
//       {/* Edit Modal */}
//       {editingSubmission && (
//         <div className="modal fade show d-block" tabIndex="-1" style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}>
//           <div className="modal-dialog modal-lg modal-dialog-centered">
//             <div className="modal-content shadow-lg border-0">
//               <div className="modal-header bg-primary text-white">
//                 <h5 className="modal-title d-flex align-items-center">
//                   <Edit3 className="me-2" size={20} />
//                   Update Your Submission
//                 </h5>
//                 <button 
//                   type="button" 
//                   className="btn-close btn-close-white" 
//                   onClick={() => setEditingSubmission(null)}
//                   disabled={updating}
//                 />
//               </div>
              
//               <div className="modal-body p-4">
//                 <div className="row g-4">
//                   <div className="col-md-6">
//                     <label className="form-label fw-semibold d-flex align-items-center">
//                       <User className="me-2 text-primary" size={16} />
//                       Full Name
//                     </label>
//                     <input 
//                       type="text" 
//                       className="form-control form-control-lg" 
//                       name="name" 
//                       value={formData.name} 
//                       onChange={handleInputChange} 
//                       placeholder="Enter your full name"
//                     />
//                   </div>
                  
//                   <div className="col-md-6">
//                     <label className="form-label fw-semibold d-flex align-items-center">
//                       <Phone className="me-2 text-primary" size={16} />
//                       Phone Number
//                     </label>
//                     <input 
//                       type="tel" 
//                       className="form-control form-control-lg" 
//                       name="phone" 
//                       value={formData.phone} 
//                       onChange={handleInputChange} 
//                       placeholder="Enter your phone number"
//                     />
//                   </div>
                  
//                   <div className="col-12">
//                     <label className="form-label fw-semibold d-flex align-items-center">
//                       <Mail className="me-2 text-primary" size={16} />
//                       Email Address
//                     </label>
//                     <input 
//                       type="email" 
//                       className="form-control form-control-lg" 
//                       name="email" 
//                       value={formData.email} 
//                       onChange={handleInputChange} 
//                       placeholder="Enter your email address"
//                     />
//                   </div>
                  
//                   <div className="col-12">
//                     <label className="form-label fw-semibold d-flex align-items-center">
//                       <GraduationCap className="me-2 text-primary" size={16} />
//                       School Attended
//                     </label>
//                     <input 
//                       type="text" 
//                       className="form-control form-control-lg" 
//                       name="school_attended" 
//                       value={formData.school_attended} 
//                       onChange={handleInputChange} 
//                       placeholder="Enter your school name"
//                     />
//                   </div>
                  
                  
 

//   <div className="col-12">
//   <label className="form-label fw-semibold d-flex align-items-center">
//     <Upload className="me-2 text-primary" size={16} />
//     Update Your Image  
//   </label>
  
//   {/* Hidden file input */}
//   <input 
//     type="file" 
//     ref={fileInputRef}
//     className="d-none" 
//     accept="image/*"
//     onChange={handleImageChange}
//   />
  
//   {/* Custom button that triggers file input */}
//   <button 
//     type="button"
//     className="btn btn-outline-primary btn-lg d-flex align-items-center"
//     onClick={() => fileInputRef.current?.click()}
//   >
//     <Upload className="me-2" size={16} />
//     Choose Image
//   </button>
  
//   {/* Image Preview */}
// {/* Image Preview */}
// {formData.image_base64 && (
//   <div className="mt-3">
//     <img 
//       src={formData.image_base64.startsWith('data:') ? formData.image_base64 : `data:image/jpeg;base64,${formData.image_base64}`}
//       alt="Preview" 
//       className="img-thumbnail"
//       style={{ maxWidth: '200px', maxHeight: '200px', objectFit: 'cover' }}
//     />
//   </div>
// )}
// </div>
  

 


//                   <div className="col-12">
//                     <label className="form-label fw-semibold d-flex align-items-center">
//                       <Upload className="me-2 text-primary" size={16} />
//                       Update Credentials (Optional)
//                     </label>
//                     <input 
//                       type="file" 
//                       className="form-control form-control-lg" 
//                       accept=".pdf"
//                       onChange={handleFileChange}
//                     />
//                     <div className="form-text">
//                       <FileText className="me-1" size={14} />
//                       Upload new PDF credentials if you want to replace the current one
//                     </div>
//                   </div>
//                 </div>
//               </div>
              
//               <div className="modal-footer bg-light">
//                 <button 
//                   type="button" 
//                   className="btn btn-outline-secondary" 
//                   onClick={() => setEditingSubmission(null)}
//                   disabled={updating}
//                 >
//                   <X className="me-2" size={16} />
//                   Cancel
//                 </button>
//                 <button 
//                   type="button" 
//                   className="btn btn-primary"
//                   onClick={handleSubmit}
//                   disabled={updating}
//                 >
//                   {updating ? (
//                     <>
//                       <Loader2 className="me-2" size={16} style={{ animation: 'spin 1s linear infinite' }} />
//                       Updating...
//                     </>
//                   ) : (
//                     <>
//                       <CheckCircle className="me-2" size={16} />
//                       Update Submission
//                     </>
//                   )}
//                 </button>
//               </div>
//             </div>
//           </div>
//         </div>
//       )}

//       {/* Main Content */}
//       <div className="row">
//         <div className="col-12">
//           <div className="d-flex align-items-center justify-content-between mb-4">
//             <h2 className="mb-0 d-flex align-items-center text-dark">
//               <Award className="me-3 text-primary" size={32} />
//               Your Application Status
//             </h2>
//             <button 
//               className="btn btn-outline-primary"
//               onClick={fetchSubmissions}
//               disabled={loading}
//             >
//               <RefreshCw className="me-2" size={16} />
//               Refresh
//             </button>
//           </div>
//         </div>
//       </div>

//       {submissions.length === 0 ? (
//         <div className="row justify-content-center">
//           <div className="col-md-6">
//             <div className="card border-0 shadow-sm text-center py-5">
//               <div className="card-body">
//                 <FileText className="text-muted mb-4" size={64} />
//                 <h4 className="text-muted mb-3">No Submissions Yet</h4>
//                 <p className="text-muted">You haven't submitted any applications yet. Your submissions will appear here once you've made them.</p>
//               </div>
//             </div>
//           </div>
//         </div>
//       ) : (
//         <div className="row g-4">
//           {submissions.map((submission) => (
//             <div key={submission.id} className="col-lg-6 col-xl-4">
//               <div className="card border-0 shadow-sm h-100">
//                 <div className="card-header bg-white border-0 pb-0">
//                   <div className="d-flex align-items-center justify-content-between">
//                     <div className="d-flex align-items-center">
//                       {getStatusIcon(submission.status)}
//                       <span className={`badge bg-${getStatusColor(submission.status)} ms-2`}>
//                         {submission.status.charAt(0).toUpperCase() + submission.status.slice(1)}
//                       </span>
//                     </div>
//                     <small className="text-muted">#{submission.id}</small>
//                   </div>
//                 </div>
                
//                 <div className="card-body">
//                   {/* Profile Section */}
//                   <div className="text-center mb-4">
//                     <div className="bg-primary-subtle rounded-circle d-inline-flex align-items-center justify-content-center mb-3" 
//                          style={{width: '80px', height: '80px'}}>
//                       {submission.image_base64 ? (
//                         <img 
//                           src={`data:image/jpeg;base64,${submission.image_base64}`}
//                           alt="Profile"
//                           className="rounded-circle"
//                           style={{width: '76px', height: '76px', objectFit: 'cover'}}
//                         />
//                       ) : (
//                         <User className="text-primary" size={32} />
//                       )}
//                     </div>
//                     <h5 className="mb-1">{submission.name}</h5>
//                     <p className="text-muted mb-0">{submission.email}</p>
//                   </div>

//                   {/* Details */}
//                   <div className="row g-3 mb-4">
//                     <div className="col-12">
//                       <div className="d-flex align-items-center">
//                         <Phone className="text-primary me-2" size={16} />
//                         <small className="text-muted">Phone:</small>
//                         <span className="ms-2">{submission.phone}</span>
//                       </div>
//                     </div>
//                     <div className="col-12">
//                       <div className="d-flex align-items-center">
//                         <GraduationCap className="text-primary me-2" size={16} />
//                         <small className="text-muted">School:</small>
//                         <span className="ms-2">{submission.school_attended}</span>
//                       </div>
//                     </div>
//                   </div>

//                   {/* Dates */}
//                   <div className="bg-light rounded p-3 mb-3">
//                     <div className="d-flex align-items-center mb-2">
//                       <Calendar className="text-primary me-2" size={16} />
//                       <small className="text-muted">Submitted:</small>
//                       <span className="ms-2 small">{formatDate(submission.created_at)}</span>
//                     </div>
//                     {submission.updated_at !== submission.created_at && (
//                       <div className="d-flex align-items-center">
//                         <RefreshCw className="text-primary me-2" size={16} />
//                         <small className="text-muted">Updated:</small>
//                         <span className="ms-2 small">{formatDate(submission.updated_at)}</span>
//                       </div>
//                     )}
//                   </div>

//                   {/* Admin Comment */}
//                   {submission.admin_comment && (
//                     <div className="alert alert-info border-0 mb-3">
//                       <div className="d-flex align-items-start">
//                         <MessageSquare className="text-info me-2 mt-1" size={16} />
//                         <div>
//                           <small className="fw-semibold text-info">Admin Feedback:</small>
//                           <p className="mb-0 small mt-1">{submission.admin_comment}</p>
//                         </div>
//                       </div>
//                     </div>
//                   )}
//                 </div>

//                 {/* Actions */}
//                 <div className="card-footer bg-white border-0">
//                   {submission.status === 'rejected' ? (
//                     <button 
//                       className="btn btn-primary w-100"
//                       onClick={() => handleEdit(submission)}
//                     >
//                       <Edit3 className="me-2" size={16} />
//                       Edit & Resubmit
//                     </button>
//                   ) : (
//                     <div className="text-center">
//                       <small className="text-muted">
//                         {submission.status === 'approved' ? 
//                           'Your application has been approved!' : 
//                           'Your application is under review'
//                         }
//                       </small>
//                     </div>
//                   )}
//                 </div>
//               </div>
//             </div>
//           ))}
//         </div>
//       )}

//       <style jsx>{`
//         @keyframes spin {
//           from { transform: rotate(0deg); }
//           to { transform: rotate(360deg); }
//         }
        
//         .card:hover {
//           transform: translateY(-2px);
//           transition: transform 0.2s ease;
//         }
        
//         .btn:focus {
//           box-shadow: 0 0 0 0.2rem rgba(13, 110, 253, 0.25);
//         }
        
//         .alert {
//           border-left: 4px solid currentColor;
//         }
//       `}</style>
//     </div>
//   );
// };

// export default SubmissionStatus;



import React, { useState, useEffect, useRef } from 'react';
import axios from 'axios';
import {
  Eye,
  Edit3,
  CheckCircle,
  XCircle,
  Clock,
  Upload,
  User,
  Mail,
  Phone,
  GraduationCap,
  FileText,
  X,
  Loader2,
  AlertTriangle,
  Calendar,
  MessageSquare,
  Award,
  RefreshCw,
  Camera,
  Download,
  MapPin,
  Briefcase,
  Heart,
  Star
} from 'lucide-react';

const API_BASE_URL = 'http://localhost:5000/api/users';

const SubmissionStatus = ({ token }) => {
  const [submissions, setSubmissions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [editingSubmission, setEditingSubmission] = useState(null);
  const [updating, setUpdating] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    school_attended: '',
    image_base64: '',
    credentials: null
  });

  const fetchSubmissions = async () => {
    try {
      setLoading(true);
      const response = await axios.get(`${API_BASE_URL}/submissions`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setSubmissions(response.data.submissions);
      setError(null);
    } catch (error) {
      console.error('Error fetching submissions:', error);
      setError('Failed to fetch submissions. Please try again later.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (token) {
      fetchSubmissions();
    }
  }, [token]);

  const handleEdit = (submission) => {
    setEditingSubmission(submission);
    setFormData({
      name: submission.name,
      phone: submission.phone,
      email: submission.email,
      school_attended: submission.school_attended,
      image_base64: submission.image_base64,
      credentials: null
    });
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setFormData(prev => ({ ...prev, credentials: file }));
    }
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      if (file.size > 5 * 1024 * 1024) {
        setError('File size too large. Maximum 5MB allowed.');
        return;
      }
      if (!file.type.startsWith('image/')) {
        setError('Please select a valid image file.');
        return;
      }
      const reader = new FileReader();
      reader.onload = (e) => {
        const base64 = e.target.result;
        setFormData(prev => ({ ...prev, image_base64: base64 }));
      };
      reader.readAsDataURL(file);
    }
  };

  const fileInputRef = useRef(null);

  const handleSubmit = async () => {
    setUpdating(true);

    const formDataToSend = new FormData();
    formDataToSend.append('name', formData.name);
    formDataToSend.append('phone', formData.phone);
    formDataToSend.append('email', formData.email);
    formDataToSend.append('school_attended', formData.school_attended);
    formDataToSend.append('image_base64', formData.image_base64);

    if (formData.credentials) {
      formDataToSend.append('credentials', formData.credentials);
    }

    try {
      const response = await axios.put(`${API_BASE_URL}/submissions/${editingSubmission.id}`, formDataToSend, {
        headers: {
          Authorization: `Bearer ${token}`,
          'Content-Type': 'multipart/form-data'
        }
      });

      const successAlert = document.createElement('div');
      successAlert.className = 'alert alert-success alert-dismissible fade show position-fixed';
      successAlert.style.cssText = 'top: 20px; right: 20px; z-index: 9999; min-width: 300px;';
      successAlert.innerHTML = `
        <div class="d-flex align-items-center">
          <div class="me-2">✓</div>
          ${response.data.message}
          <button type="button" class="btn-close ms-auto" onclick="this.parentElement.parentElement.remove()"></button>
        </div>
      `;
      document.body.appendChild(successAlert);
      setTimeout(() => successAlert.remove(), 5000);

      await fetchSubmissions();
      setEditingSubmission(null);
    } catch (error) {
      console.error('Error updating submission:', error);
      setError('Failed to update submission. Please try again later.');
    } finally {
      setUpdating(false);
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'approved': return 'success';
      case 'rejected': return 'danger';
      default: return 'warning';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'approved': return <CheckCircle size={20} />;
      case 'rejected': return <XCircle size={20} />;
      default: return <Clock size={20} />;
    }
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  if (loading) {
    return (
      <div className="d-flex justify-content-center align-items-center" style={{ height: '100vh', width: '100%' }}>
        <div className="text-center text-dark">
          <Loader2 className="mb-3" size={48} style={{ animation: 'spin 1s linear infinite' }} />
          <h5>Loading your profile...</h5>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="d-flex justify-content-center align-items-center" style={{ height: '100vh', width: '100%' }}>
        <div className="text-center">
          <div className="bg-white rounded-4 p-5" style={{ maxWidth: '400px' }}>
            <AlertTriangle className="mb-3 text-danger" size={48} />
            <h5 className="mb-3">Connection Error</h5>
            <p className="text-muted mb-4">{error}</p>
            <button
              className="btn btn-outline-primary rounded-pill px-4"
              onClick={fetchSubmissions}
            >
              <RefreshCw className="me-2" size={16} />
              Try Again
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (submissions.length === 0) {
    return (
      <div className="d-flex justify-content-center align-items-center" style={{ height: '100vh', width: '100%' }}>
        <div className="text-center text-dark">
          <FileText size={64} className="mb-4 opacity-75" />
          <h2 className="mb-3">No Applications Yet</h2>
          <p className="lead opacity-90">You haven't submitted any applications yet. Your profile will appear here once you've made a submission.</p>
        </div>
      </div>
    );
  }

  const latestSubmission = submissions[0];

  return (
    <div style={{ width: '100%' }}>
      {editingSubmission && (
        <div className="modal fade show d-block" tabIndex="-1" style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}>
          <div className="modal-dialog modal-lg modal-dialog-centered">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title d-flex align-items-center">
                  <Edit3 className="me-2" size={20} />
                  Update Your Profile
                </h5>
                <button
                  type="button"
                  className="btn-close"
                  onClick={() => setEditingSubmission(null)}
                  disabled={updating}
                />
              </div>

              <div className="modal-body p-4">
                <div className="row g-4">
                  <div className="col-md-6">
                    <label className="form-label fw-semibold d-flex align-items-center">
                      <User className="me-2" size={16} />
                      Full Name
                    </label>
                    <input
                      type="text"
                      className="form-control"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      placeholder="Enter your full name"
                    />
                  </div>

                  <div className="col-md-6">
                    <label className="form-label fw-semibold d-flex align-items-center">
                      <Phone className="me-2" size={16} />
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      className="form-control"
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      placeholder="Enter your phone number"
                    />
                  </div>

                  <div className="col-12">
                    <label className="form-label fw-semibold d-flex align-items-center">
                      <Mail className="me-2" size={16} />
                      Email Address
                    </label>
                    <input
                      type="email"
                      className="form-control"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      placeholder="Enter your email address"
                    />
                  </div>

                  <div className="col-12">
                    <label className="form-label fw-semibold d-flex align-items-center">
                      <GraduationCap className="me-2" size={16} />
                      School Attended
                    </label>
                    <input
                      type="text"
                      className="form-control"
                      name="school_attended"
                      value={formData.school_attended}
                      onChange={handleInputChange}
                      placeholder="Enter your school name"
                    />
                  </div>

                  <div className="col-12">
                    <label className="form-label fw-semibold d-flex align-items-center">
                      <Camera className="me-2" size={16} />
                      Update Your Photo
                    </label>

                    <input
                      type="file"
                      ref={fileInputRef}
                      className="d-none"
                      accept="image/*"
                      onChange={handleImageChange}
                    />

                    <button
                      type="button"
                      className="btn btn-light d-flex align-items-center"
                      onClick={() => fileInputRef.current?.click()}
                    >
                      <Camera className="me-2" size={16} />
                      Choose Photo
                    </button>

                    {formData.image_base64 && (
                      <div className="mt-3">
                        <img
                          src={formData.image_base64.startsWith('data:') ? formData.image_base64 : `data:image/jpeg;base64,${formData.image_base64}`}
                          alt="Preview"
                          className="rounded-circle"
                          style={{ width: '80px', height: '80px', objectFit: 'cover' }}
                        />
                      </div>
                    )}
                  </div>

                  <div className="col-12">
                    <label className="form-label fw-semibold d-flex align-items-center">
                      <FileText className="me-2" size={16} />
                      Update Credentials (Optional)
                    </label>
                    <input
                      type="file"
                      className="form-control"
                      accept=".pdf"
                      onChange={handleFileChange}
                    />
                  </div>
                </div>
              </div>

              <div className="modal-footer">
                <button
                  type="button"
                  className="btn btn-light"
                  onClick={() => setEditingSubmission(null)}
                  disabled={updating}
                >
                  Cancel
                </button>
                <button
                  type="button"
                  className="btn btn-primary"
                  onClick={handleSubmit}
                  disabled={updating}
                >
                  {updating ? (
                    <>
                      <Loader2 className="me-2" size={16} style={{ animation: 'spin 1s linear infinite' }} />
                      Updating...
                    </>
                  ) : (
                    <>
                      <CheckCircle className="me-2" size={16} />
                      Update Profile
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      <div className="container py-3" style={{ width: '100%' }}>
        <div className="row justify-content-center">
          <div className="col-lg-12">
            <div className="p-3">
              <div className="d-flex justify-content-end p-3">
                <button
                  className="btn btn-light btn-sm me-2"
                  onClick={fetchSubmissions}
                >
                  <RefreshCw size={16} className="me-1" />
                  Refresh
                </button>
                {latestSubmission.status === 'rejected' && (
                  <button
                    className="btn btn-light btn-sm"
                    onClick={() => handleEdit(latestSubmission)}
                  >
                    <Edit3 size={16} className="me-1" />
                    Edit
                  </button>
                )}
              </div>

              <div className="text-center p-3">
                {latestSubmission.image_base64 ? (
                  <img
                    src={`data:image/jpeg;base64,${latestSubmission.image_base64}`}
                    alt="Profile"
                    className="rounded-circle"
                    style={{ width: '120px', height: '120px', objectFit: 'cover' }}
                  />
                ) : (
                  <div
                    className="rounded-circle bg-light d-flex align-items-center justify-content-center mx-auto"
                    style={{ width: '120px', height: '120px' }}
                  >
                    <User size={48} className="text-muted" />
                  </div>
                )}
                <h2 className="mb-1">{latestSubmission.name}</h2>
                <p className="text-muted mb-3">{latestSubmission.school_attended}</p>

                <div className="d-flex justify-content-center align-items-center mb-4">
                  {getStatusIcon(latestSubmission.status)}
                  <span className={`badge bg-${getStatusColor(latestSubmission.status)} ms-2`}>
                    {latestSubmission.status.charAt(0).toUpperCase() + latestSubmission.status.slice(1)}
                  </span>
                </div>

                <div className="row justify-content-center mb-4">
                  <div className="col-md-6 text-center">
                    <div className="d-flex align-items-center justify-content-center text-muted">
                      <Mail size={18} className="me-2" />
                      <span>{latestSubmission.email}</span>
                    </div>
                  </div>
                  <div className="col-md-6 text-center">
                    <div className="d-flex align-items-center justify-content-center text-muted">
                      <Phone size={18} className="me-2" />
                      <span>{latestSubmission.phone}</span>
                    </div>
                  </div>
                </div>

                {latestSubmission.admin_comment && (
                  <div className="bg-light p-3 mb-4">
                    <div className="d-flex align-items-start">
                      <MessageSquare className="me-3 mt-1 text-muted" size={20} />
                      <div>
                        <h6 className="fw-semibold mb-2">Admin Feedback</h6>
                        <p className="mb-0 text-muted">{latestSubmission.admin_comment}</p>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              <div className="row">
                <div className="col-md-6">
                  <h5 className="d-flex align-items-center mb-3">
                    <FileText className="me-2" size={20} />
                    Application Details
                  </h5>
                  <div className="mb-3">
                    <div className="d-flex align-items-center">
                      <Calendar size={16} className="me-3 text-muted" />
                      <div className="text-muted">
                        <div>Submitted: {formatDate(latestSubmission.created_at)}</div>
                        {latestSubmission.updated_at !== latestSubmission.created_at && (
                          <div>Updated: {formatDate(latestSubmission.updated_at)}</div>
                        )}
                      </div>
                    </div>
                  </div>
                  <div>
                    <div className="d-flex align-items-center">
                      <Award size={16} className="me-3 text-muted" />
                      <span className="text-muted">Application #{latestSubmission.id}</span>
                    </div>
                  </div>
                </div>

                <div className="col-md-6">
                  <h5 className="d-flex align-items-center mb-3">
                    <GraduationCap className="me-2" size={20} />
                    Education
                  </h5>
                  <div>
                    <div className="d-flex align-items-center">
                      <GraduationCap size={16} className="me-3 text-muted" />
                      <span className="text-muted">{latestSubmission.school_attended}</span>
                    </div>
                  </div>
                </div>

                {submissions.length > 1 && (
                  <div className="col-12 mt-4">
                    <h5 className="d-flex align-items-center mb-3">
                      <Clock className="me-2" size={20} />
                      Application History
                    </h5>
                    <div className="row">
                      {submissions.slice(1).map((submission) => (
                        <div key={submission.id} className="col-md-6 mb-3">
                          <div className="bg-light p-3">
                            <div className="d-flex justify-content-between mb-2">
                              <span className="fw-semibold">Application #{submission.id}</span>
                              <span className={`badge bg-${getStatusColor(submission.status)}`}>
                                {submission.status}
                              </span>
                            </div>
                            <div className="text-muted">
                              {formatDate(submission.created_at)}
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
};

export default SubmissionStatus;
