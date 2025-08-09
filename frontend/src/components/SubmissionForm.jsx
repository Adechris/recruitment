// // src/components/SubmissionForm.jsx
// import React, { useState } from 'react';
// import axios from 'axios';

// const API_BASE_URL = 'http://localhost:5000/api';

// const SubmissionForm = ({ token, editData = null, onSuccess = null }) => {
//   const [formData, setFormData] = useState({
//     name: editData?.name || '',
//     phone: editData?.phone || '',
//     email: editData?.email || '',
//     school_attended: editData?.school_attended || '',
//     image_base64: editData?.image_base64 || ''
//   });
//   const [credentialsFile, setCredentialsFile] = useState(null);
//   const [imagePreview, setImagePreview] = useState(editData?.image_base64 || '');
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState('');

//   const handleInputChange = (e) => {
//     setFormData({ ...formData, [e.target.name]: e.target.value });
//   };

//   const handleImageChange = (e) => {
//     const file = e.target.files[0];
//     if (file) {
//       if (file.size > 5 * 1024 * 1024) {
//         setError('File size too large. Maximum 5MB allowed.');
//         return;
//       }
//       if (!file.type.startsWith('image/')) {
//         setError('Please select a valid image file.');
//         return;
//       }
//       const reader = new FileReader();
//       reader.onload = (e) => {
//         const base64 = e.target.result;
//         setFormData({ ...formData, image_base64: base64 });
//         setImagePreview(base64);
//       };
//       reader.readAsDataURL(file);
//     }
//   };

//   const handleCredentialsChange = (e) => {
//     const file = e.target.files[0];
//     if (file) {
//       if (file.size > 5 * 1024 * 1024) {
//         setError('File size too large. Maximum 5MB allowed.');
//         return;
//       }
//       if (file.type !== 'application/pdf') {
//         setError('Only PDF files are allowed for credentials.');
//         return;
//       }
//       setCredentialsFile(file);
//     }
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setLoading(true);
//     setError('');

//     if (!formData.image_base64) {
//       setError('Please select an image');
//       setLoading(false);
//       return;
//     }

//     if (!credentialsFile && !editData) {
//       setError('Please select a PDF file for credentials');
//       setLoading(false);
//       return;
//     }

//     try {
//       const submitData = new FormData();
//       submitData.append('name', formData.name);
//       submitData.append('phone', formData.phone);
//       submitData.append('email', formData.email);
//       submitData.append('school_attended', formData.school_attended);
//       submitData.append('image_base64', formData.image_base64);
      
//       if (credentialsFile) {
//         submitData.append('credentials', credentialsFile);
//       }

//       const url = editData 
//         ? `${API_BASE_URL}/users/submissions/${editData.id}`
//         : `${API_BASE_URL}/users/submissions`;
        
//       const method = editData ? 'put' : 'post';

//       await axios[method](url, submitData, {
//         headers: {
//           'Authorization': `Bearer ${token}`,
//           'Content-Type': 'multipart/form-data'
//         }
//       });

//       alert(editData ? 'Submission updated successfully!' : 'Submission created successfully!');
      
//       if (onSuccess) {
//         onSuccess();
//       } else {
//         setFormData({ name: '', phone: '', email: '', school_attended: '', image_base64: '' });
//         setCredentialsFile(null);
//         setImagePreview('');
//       }
//     } catch (error) {
//       setError(error.response?.data?.message || 'Submission failed');
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div className="card">
//       <div className="card-header">
//         <h5>{editData ? 'Edit Submission' : 'Submit Your Credentials'}</h5>
//       </div>
//       <div className="card-body">
//         {error && <div className="alert alert-danger" role="alert">{error}</div>}
//         <form onSubmit={handleSubmit}>
//           <div className="mb-3">
//             <label className="form-label">Full Name *</label>
//             <input
//               type="text"
//               className="form-control"
//               name="name"
//               value={formData.name}
//               onChange={handleInputChange}
//               required
//             />
//           </div>
//           <div className="mb-3">
//             <label className="form-label">Phone Number *</label>
//             <input
//               type="tel"
//               className="form-control"
//               name="phone"
//               value={formData.phone}
//               onChange={handleInputChange}
//               required
//             />
//           </div>
//           <div className="mb-3">
//             <label className="form-label">Email Address *</label>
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
//             <label className="form-label">School Attended *</label>
//             <input
//               type="text"
//               className="form-control"
//               name="school_attended"
//               value={formData.school_attended}
//               onChange={handleInputChange}
//               required
//             />
//           </div>
//           <div className="mb-3">
//             <label className="form-label">Profile Image * (Max 5MB)</label>
//             <input
//               type="file"
//               className="form-control"
//               accept="image/*"
//               onChange={handleImageChange}
//               required={!editData}
//             />
//             {imagePreview && (
//               <div className="mt-2">
//                 <img src={imagePreview} alt="Preview" style={{ maxWidth: '200px', maxHeight: '200px' }} className="img-thumbnail" />
//               </div>
//             )}
//           </div>
//           <div className="mb-3">
//             <label className="form-label">Credentials (PDF only, Max 5MB) *</label>
//             <input
//               type="file"
//               className="form-control"
//               accept=".pdf"
//               onChange={handleCredentialsChange}
//               required={!editData}
//             />
//             {credentialsFile && (
//               <div className="mt-2">
//                 <small className="text-success">Selected: {credentialsFile.name}</small>
//               </div>
//             )}
//           </div>
//           <button type="submit" className="btn btn-primary" disabled={loading}>
//             {loading ? 'Submitting...' : (editData ? 'Update Submission' : 'Submit Credentials')}
//           </button>
//         </form>
//       </div>
//     </div>
//   );
// };

// export default SubmissionForm;



// import React, { useState } from 'react';
// import axios from 'axios';
// import { AlertCircle, CheckCircle, Upload } from 'lucide-react';

// const API_BASE_URL = 'http://localhost:5000/api';

// const SubmissionForm = ({ token, editData = null, onSuccess = null }) => {
//   const [formData, setFormData] = useState({
//     name: editData?.name || '',
//     phone: editData?.phone || '',
//     email: editData?.email || '',
//     school_attended: editData?.school_attended || '',
//     image_base64: editData?.image_base64 || ''
//   });
//   const [credentialsFile, setCredentialsFile] = useState(null);
//   const [imagePreview, setImagePreview] = useState(editData?.image_base64 || '');
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState('');
//   const [hasApplied, setHasApplied] = useState(false); // New state for application check

//   const handleInputChange = (e) => {
//     setFormData({ ...formData, [e.target.name]: e.target.value });
//   };

//   const handleImageChange = (e) => {
//     const file = e.target.files[0];
//     if (file) {
//       if (file.size > 5 * 1024 * 1024) {
//         setError('File size too large. Maximum 5MB allowed.');
//         return;
//       }
//       if (!file.type.startsWith('image/')) {
//         setError('Please select a valid image file.');
//         return;
//       }
//       const reader = new FileReader();
//       reader.onload = (e) => {
//         const base64 = e.target.result;
//         setFormData({ ...formData, image_base64: base64 });
//         setImagePreview(base64);
//       };
//       reader.readAsDataURL(file);
//     }
//   };

//   const handleCredentialsChange = (e) => {
//     const file = e.target.files[0];
//     if (file) {
//       if (file.size > 5 * 1024 * 1024) {
//         setError('File size too large. Maximum 5MB allowed.');
//         return;
//       }
//       if (file.type !== 'application/pdf') {
//         setError('Only PDF files are allowed for credentials.');
//         return;
//       }
//       setCredentialsFile(file);
//     }
//   };

//   const checkApplicationStatus = async () => {
//     try {
//       const response = await axios.get(`${API_BASE_URL}/users/check-application`, {
//         headers: { Authorization: `Bearer ${token}` }
//       });
//       if (response.data.hasApplied) {
//         setHasApplied(true);
//       }
//     } catch (error) {
//       console.error('Error checking application status:', error);
//     }
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setLoading(true);
//     setError('');

//     if (hasApplied) {
//       alert('You have already applied!');
//       setLoading(false);
//       return;
//     }

//     if (!formData.image_base64) {
//       setError('Please select an image');
//       setLoading(false);
//       return;
//     }

//     if (!credentialsFile && !editData) {
//       setError('Please select a PDF file for credentials');
//       setLoading(false);
//       return;
//     }

//     try {
//       const submitData = new FormData();
//       submitData.append('name', formData.name);
//       submitData.append('phone', formData.phone);
//       submitData.append('email', formData.email);
//       submitData.append('school_attended', formData.school_attended);
//       submitData.append('image_base64', formData.image_base64);

//       if (credentialsFile) {
//         submitData.append('credentials', credentialsFile);
//       }

//       const url = editData
//         ? `${API_BASE_URL}/users/submissions/${editData.id}`
//         : `${API_BASE_URL}/users/submissions`;

//       const method = editData ? 'put' : 'post';

//       await axios[method](url, submitData, {
//         headers: {
//           'Authorization': `Bearer ${token}`,
//           'Content-Type': 'multipart/form-data'
//         }
//       });

//       alert(editData ? 'Submission updated successfully!' : 'Submission created successfully!');

//       if (onSuccess) {
//         onSuccess();
//       } else {
//         setFormData({ name: '', phone: '', email: '', school_attended: '', image_base64: '' });
//         setCredentialsFile(null);
//         setImagePreview('');
//       }
//     } catch (error) {
//       setError(error.response?.data?.message || 'Submission failed');
//     } finally {
//       setLoading(false);
//     }
//   };

//   // Check application status on mount
//   React.useEffect(() => {
//     checkApplicationStatus();
//   }, []);

//   return (
//     <div className="card">
//       <div className="card-header">
//         <h5>{editData ? 'Edit Submission' : 'Submit Your Credentials'}</h5>
//       </div>
//       <div className="card-body">
//         {error && <div className="alert alert-danger" role="alert"><AlertCircle className="me-2" />{error}</div>}
//         <form onSubmit={handleSubmit}>
//           <div className="mb-3">
//             <label className="form-label">Full Name *</label>
//             <input
//               type="text"
//               className="form-control"
//               name="name"
//               value={formData.name}
//               onChange={handleInputChange}
//               required
//             />
//           </div>
//           <div className="mb-3">
//             <label className="form-label">Phone Number *</label>
//             <input
//               type="tel"
//               className="form-control"
//               name="phone"
//               value={formData.phone}
//               onChange={handleInputChange}
//               required
//             />
//           </div>
//           <div className="mb-3">
//             <label className="form-label">Email Address *</label>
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
//             <label className="form-label">School Attended *</label>
//             <input
//               type="text"
//               className="form-control"
//               name="school_attended"
//               value={formData.school_attended}
//               onChange={handleInputChange}
//               required
//             />
//           </div>
//           <div className="mb-3">
//             <label className="form-label">Profile Image * (Max 5MB)</label>
//             <input
//               type="file"
//               className="form-control"
//               accept="image/*"
//               onChange={handleImageChange}
//               required={!editData}
//             />
//             {imagePreview && (
//               <div className="mt-2">
//                 <img src={imagePreview} alt="Preview" style={{ maxWidth: '200px', maxHeight: '200px' }} className="img-thumbnail" />
//               </div>
//             )}
//           </div>
//           <div className="mb-3">
//             <label className="form-label">Credentials (PDF only, Max 5MB) *</label>
//             <input
//               type="file"
//               className="form-control"
//               accept=".pdf"
//               onChange={handleCredentialsChange}
//               required={!editData}
//             />
//             {credentialsFile && (
//               <div className="mt-2">
//                 <small className="text-success">Selected: {credentialsFile.name}</small>
//               </div>
//             )}
//           </div>
//           <button type="submit" className="btn btn-primary" disabled={loading}>
//             {loading ? 'Submitting...' : (editData ? 'Update Submission' : 'Submit Credentials')}
//             <Upload className="ms-2" size={18} />
//           </button>
//         </form>
//       </div>
//     </div>
//   );
// };

// export default SubmissionForm;













 import React, { useState } from 'react';
import { AlertCircle, CheckCircle, Upload, User, Phone, Mail, ArrowLeft, GraduationCap, Image, FileText } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

// Mock axios for demo - replace with actual axios import
const axios = {
  get: async (url, config) => ({ data: { hasApplied: false } }),
  post: async (url, data, config) => ({ data: { success: true } }),
  put: async (url, data, config) => ({ data: { success: true } })
};

const API_BASE_URL = 'http://localhost:5000/api';

const SubmissionForm = ({ token = 'demo-token', editData = null, onSuccess = null }) => {
  const [formData, setFormData] = useState({
    name: editData?.name || '',
    phone: editData?.phone || '',
    email: editData?.email || '',
    school_attended: editData?.school_attended || '',
    image_base64: editData?.image_base64 || ''
  });
  const [credentialsFile, setCredentialsFile] = useState(null);
  const [imagePreview, setImagePreview] = useState(editData?.image_base64 || '');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [hasApplied, setHasApplied] = useState(false);
  const [focusedField, setFocusedField] = useState('');

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const navigate = useNavigate();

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
        setFormData({ ...formData, image_base64: base64 });
        setImagePreview(base64);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleCredentialsChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      if (file.size > 5 * 1024 * 1024) {
        setError('File size too large. Maximum 5MB allowed.');
        return;
      }
      if (file.type !== 'application/pdf') {
        setError('Only PDF files are allowed for credentials.');
        return;
      }
      setCredentialsFile(file);
    }
  };

  const checkApplicationStatus = async () => {
    try {
      const response = await axios.get(`${API_BASE_URL}/users/check-application`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      if (response.data.hasApplied) {
        setHasApplied(true);
      }
    } catch (error) {
      console.error('Error checking application status:', error);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    if (hasApplied) {
      alert('You have already applied!');
      setLoading(false);
      return;
    }

    if (!formData.image_base64) {
      setError('Please select an image');
      setLoading(false);
      return;
    }

    if (!credentialsFile && !editData) {
      setError('Please select a PDF file for credentials');
      setLoading(false);
      return;
    }

    try {
      const submitData = new FormData();
      submitData.append('name', formData.name);
      submitData.append('phone', formData.phone);
      submitData.append('email', formData.email);
      submitData.append('school_attended', formData.school_attended);
      submitData.append('image_base64', formData.image_base64);

      if (credentialsFile) {
        submitData.append('credentials', credentialsFile);
      }

      const url = editData
        ? `${API_BASE_URL}/users/submissions/${editData.id}`
        : `${API_BASE_URL}/users/submissions`;

      const method = editData ? 'put' : 'post';

      await axios[method](url, submitData, {
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'multipart/form-data'
        }
      });

      alert(editData ? 'Submission updated successfully!' : 'Submission created successfully!');
      navigate('/dashboard');

      if (onSuccess) {
        onSuccess();
      } else {
        setFormData({ name: '', phone: '', email: '', school_attended: '', image_base64: '' });
        setCredentialsFile(null);
        setImagePreview('');
      }
    } catch (error) {
      setError(error.response?.data?.message || 'Submission failed');
    } finally {
      setLoading(false);
    }
  };

  React.useEffect(() => {
    checkApplicationStatus();
  }, []);

  const inputFieldStyle = (fieldName) => ({
    transition: 'all 0.3s ease',
    border: focusedField === fieldName ? '2px solid #e0b4d6' : '1px solid #e8ecf0',
    boxShadow: focusedField === fieldName ? '0 0 0 3px rgba(224, 180, 214, 0.1)' : 'none',
    borderRadius: '12px',
    padding: '12px 16px 12px 45px',
    fontSize: '15px',
    backgroundColor: '#fefefe'
  });

  return (
    <div style={{
      width: '100%',
      padding: '20px',
      fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, sans-serif"
    }}>
      <ArrowLeft
        onClick={() => navigate(-1)}
        className="cursor-pointer text-xl"
      />
      {/* Header */}
      <div style={{
        padding: '32px 32px 24px',
        textAlign: 'center',
        position: 'relative'
      }}>
        <h2 style={{
          // color: '#4a044e',
          margin: '0 0 8px',
          fontSize: '28px',
          fontWeight: '700',
          letterSpacing: '-0.02em',
          position: 'relative',
          zIndex: 1
        }}>
          {editData ? 'Edit Submission' : 'Submit Your Credentials'}
        </h2>
        <p style={{
          // color: '#7c2d92',
          margin: '0',
          fontSize: '16px',
          opacity: 0.8,
          position: 'relative',
          zIndex: 1
        }}>
          Please fill in your information carefully
        </p>
      </div>

      {/* Form Content */}
      <div style={{ padding: '32px' }}>
        {error && (
          <div style={{
            background: 'linear-gradient(135deg, #fef2f2 0%, #fee2e2 100%)',
            border: '1px solid #fecaca',
            borderRadius: '16px',
            padding: '16px',
            marginBottom: '24px',
            display: 'flex',
            alignItems: 'center',
            color: '#dc2626',
            fontSize: '14px',
            animation: 'slideIn 0.3s ease'
          }}>
            <AlertCircle size={18} style={{ marginRight: '12px', flexShrink: 0 }} />
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
          {/* Name Field */}
          <div style={{ position: 'relative' }}>
            <label style={{
              display: 'block',
              marginBottom: '8px',
              color: '#4b5563',
              fontSize: '14px',
              fontWeight: '600',
              letterSpacing: '0.01em'
            }}>
              Full Name *
            </label>
            <div style={{ position: 'relative' }}>
              <User size={18} style={{
                position: 'absolute',
                left: '16px',
                top: '50%',
                transform: 'translateY(-50%)',
                color: focusedField === 'name' ? '#e0b4d6' : '#9ca3af',
                transition: 'color 0.3s ease',
                zIndex: 1
              }} />
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleInputChange}
                onFocus={() => setFocusedField('name')}
                onBlur={() => setFocusedField('')}
                required
                style={inputFieldStyle('name')}
                placeholder="Enter your full name"
              />
            </div>
          </div>

          {/* Phone Field */}
          <div style={{ position: 'relative' }}>
            <label style={{
              display: 'block',
              marginBottom: '8px',
              color: '#4b5563',
              fontSize: '14px',
              fontWeight: '600',
              letterSpacing: '0.01em'
            }}>
              Phone Number *
            </label>
            <div style={{ position: 'relative' }}>
              <Phone size={18} style={{
                position: 'absolute',
                left: '16px',
                top: '50%',
                transform: 'translateY(-50%)',
                color: focusedField === 'phone' ? '#e0b4d6' : '#9ca3af',
                transition: 'color 0.3s ease',
                zIndex: 1
              }} />
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleInputChange}
                onFocus={() => setFocusedField('phone')}
                onBlur={() => setFocusedField('')}
                required
                style={inputFieldStyle('phone')}
                placeholder="Enter your phone number"
              />
            </div>
          </div>

          {/* Email Field */}
          <div style={{ position: 'relative' }}>
            <label style={{
              display: 'block',
              marginBottom: '8px',
              color: '#4b5563',
              fontSize: '14px',
              fontWeight: '600',
              letterSpacing: '0.01em'
            }}>
              Email Address *
            </label>
            <div style={{ position: 'relative' }}>
              <Mail size={18} style={{
                position: 'absolute',
                left: '16px',
                top: '50%',
                transform: 'translateY(-50%)',
                color: focusedField === 'email' ? '#e0b4d6' : '#9ca3af',
                transition: 'color 0.3s ease',
                zIndex: 1
              }} />
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                onFocus={() => setFocusedField('email')}
                onBlur={() => setFocusedField('')}
                required
                style={inputFieldStyle('email')}
                placeholder="Enter your email address"
              />
            </div>
          </div>

          {/* School Field */}
          <div style={{ position: 'relative' }}>
            <label style={{
              display: 'block',
              marginBottom: '8px',
              color: '#4b5563',
              fontSize: '14px',
              fontWeight: '600',
              letterSpacing: '0.01em'
            }}>
              School Attended *
            </label>
            <div style={{ position: 'relative' }}>
              <GraduationCap size={18} style={{
                position: 'absolute',
                left: '16px',
                top: '50%',
                transform: 'translateY(-50%)',
                color: focusedField === 'school_attended' ? '#e0b4d6' : '#9ca3af',
                transition: 'color 0.3s ease',
                zIndex: 1
              }} />
              <input
                type="text"
                name="school_attended"
                value={formData.school_attended}
                onChange={handleInputChange}
                onFocus={() => setFocusedField('school_attended')}
                onBlur={() => setFocusedField('')}
                required
                style={inputFieldStyle('school_attended')}
                placeholder="Enter your school name"
              />
            </div>
          </div>

          {/* Image Upload */}
          <div>
            <label style={{
              display: 'block',
              marginBottom: '8px',
              color: '#4b5563',
              fontSize: '14px',
              fontWeight: '600',
              letterSpacing: '0.01em'
            }}>
              Profile Image * (Max 5MB)
            </label>
            <div style={{
              border: '2px dashed #e0b4d6',
              borderRadius: '16px',
              padding: '24px',
              textAlign: 'center',
              background: 'linear-gradient(135deg, #fdf7fd 0%, #f8f3f8 100%)',
              transition: 'all 0.3s ease',
              cursor: 'pointer',
              position: 'relative'
            }}>
              <input
                type="file"
                accept="image/*"
                onChange={handleImageChange}
                required={!editData}
                style={{
                  position: 'absolute',
                  inset: 0,
                  opacity: 0,
                  cursor: 'pointer'
                }}
              />
              <Image size={32} style={{ color: '#e0b4d6', marginBottom: '12px' }} />
              <p style={{ margin: '0 0 4px', color: '#6b7280', fontSize: '14px' }}>
                Click to upload or drag and drop
              </p>
              <p style={{ margin: 0, color: '#9ca3af', fontSize: '12px' }}>
                PNG, JPG, GIF up to 5MB
              </p>
            </div>
            {imagePreview && (
              <div style={{
                marginTop: '16px',
                display: 'flex',
                justifyContent: 'center'
              }}>
                <img
                  src={imagePreview}
                  alt="Preview"
                  style={{
                    maxWidth: '200px',
                    maxHeight: '200px',
                    borderRadius: '12px',
                    boxShadow: '0 8px 16px rgba(0, 0, 0, 0.1)',
                    border: '2px solid white'
                  }}
                />
              </div>
            )}
          </div>

          {/* Credentials Upload */}
          <div>
            <label style={{
              display: 'block',
              marginBottom: '8px',
              color: '#4b5563',
              fontSize: '14px',
              fontWeight: '600',
              letterSpacing: '0.01em'
            }}>
              Credentials (PDF only, Max 5MB) *
            </label>
            <div style={{
              border: '2px dashed #e0b4d6',
              borderRadius: '16px',
              padding: '24px',
              textAlign: 'center',
              background: 'linear-gradient(135deg, #fdf7fd 0%, #f8f3f8 100%)',
              transition: 'all 0.3s ease',
              cursor: 'pointer',
              position: 'relative'
            }}>
              <input
                type="file"
                accept=".pdf"
                onChange={handleCredentialsChange}
                required={!editData}
                style={{
                  position: 'absolute',
                  inset: 0,
                  opacity: 0,
                  cursor: 'pointer'
                }}
              />
              <FileText size={32} style={{ color: '#e0b4d6', marginBottom: '12px' }} />
              <p style={{ margin: '0 0 4px', color: '#6b7280', fontSize: '14px' }}>
                Click to upload PDF credentials
              </p>
              <p style={{ margin: 0, color: '#9ca3af', fontSize: '12px' }}>
                PDF files only, up to 5MB
              </p>
            </div>
            {credentialsFile && (
              <div style={{
                marginTop: '12px',
                padding: '12px 16px',
                background: 'linear-gradient(135deg, #f0fdf4 0%, #dcfce7 100%)',
                borderRadius: '12px',
                border: '1px solid #bbf7d0',
                display: 'flex',
                alignItems: 'center',
                fontSize: '14px',
                color: '#166534'
              }}>
                <CheckCircle size={16} style={{ marginRight: '8px' }} />
                Selected: {credentialsFile.name}
              </div>
            )}
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={loading}
            style={{
              background: loading
                ? 'linear-gradient(135deg, #e0b4d6 0%, #d8b4fe 100%)'
                : 'linear-gradient(135deg, #a855f7 0%, #d946ef 50%, #e879f9 100%)',
              border: 'none',
              borderRadius: '16px',
              padding: '16px 24px',
              color: 'white',
              fontSize: '16px',
              fontWeight: '600',
              cursor: loading ? 'not-allowed' : 'pointer',
              transition: 'all 0.3s ease',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '8px',
              opacity: loading ? 0.7 : 1,
              transform: loading ? 'scale(0.98)' : 'scale(1)',
              boxShadow: loading
                ? 'none'
                : '0 8px 16px rgba(168, 85, 247, 0.3), 0 4px 8px rgba(168, 85, 247, 0.2)',
              letterSpacing: '0.01em'
            }}
            onMouseOver={(e) => {
              if (!loading) {
                e.target.style.transform = 'scale(1.02) translateY(-1px)';
                e.target.style.boxShadow = '0 12px 24px rgba(168, 85, 247, 0.4), 0 6px 12px rgba(168, 85, 247, 0.3)';
              }
            }}
            onMouseOut={(e) => {
              if (!loading) {
                e.target.style.transform = 'scale(1)';
                e.target.style.boxShadow = '0 8px 16px rgba(168, 85, 247, 0.3), 0 4px 8px rgba(168, 85, 247, 0.2)';
              }
            }}
          >
            {loading ? 'Submitting...' : (editData ? 'Update Submission' : 'Submit Credentials')}
            <Upload size={18} style={{
              transform: loading ? 'rotate(0deg)' : 'rotate(0deg)',
              transition: 'transform 0.3s ease'
            }} />
          </button>
        </form>
      </div>

      <style jsx>{`
        @keyframes slideIn {
          from {
            opacity: 0;
            transform: translateY(-10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        input:focus {
          outline: none;
        }

        input::placeholder {
          color: #9ca3af;
          font-weight: 400;
        }
      `}</style>
    </div>
  );
};

export default SubmissionForm;
