import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useParams, useNavigate } from 'react-router-dom';

const API_BASE_URL = 'http://localhost:5000/api';

const SubmissionDetail = ({ token }) => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [submission, setSubmission] = useState(null);
  const [reviewAction, setReviewAction] = useState('');
  const [comment, setComment] = useState('');

  useEffect(() => {
    const fetchSubmission = async () => {
      try {
        const response = await axios.get(`${API_BASE_URL}/admin/submissions/${id}`, {
          headers: { Authorization: `Bearer ${token}` }
        });
        setSubmission(response.data.submission);
      } catch (error) {
        console.error('Error fetching submission:', error);
      }
    };

    fetchSubmission();
  }, [id, token]);

  const handleReview = async () => {
    if (!reviewAction) {
      alert('Please select an action (Approve or Reject)');
      return;
    }
    if (reviewAction === 'rejected' && !comment.trim()) {
      alert('Please provide a comment for rejection');
      return;
    }

    try {
      await axios.put(`${API_BASE_URL}/admin/submissions/${id}`, {
        status: reviewAction,
        admin_comment: comment
      }, {
        headers: { Authorization: `Bearer ${token}` }
      });

      alert(`Submission ${reviewAction} successfully!`);
      navigate('/dashboard');
    } catch (error) {
      alert('Error updating submission: ' + (error.response?.data?.message || 'Unknown error'));
    }
  };

  const downloadPDF = async () => {
    try {
      const response = await axios.get(`${API_BASE_URL}/admin/submissions/${id}/pdf`, {
        headers: { Authorization: `Bearer ${token}` },
        responseType: 'blob'
      });

      const url = window.URL.createObjectURL(new Blob([response.data]));
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', `${submission.name}_credentials.pdf`);
      document.body.appendChild(link);
      link.click();
      link.remove();
    } catch (error) {
      alert('Error downloading PDF: ' + (error.response?.data?.message || 'Unknown error'));
    }
  };

  if (!submission) {
    return (
      <div className="text-center py-4">
        <div className="spinner-border" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
      </div>
    );
  }

  return (
    <div>
      <div className="mb-3">
        <button className="btn btn-secondary" onClick={() => navigate('/dashboard')}>
          ← Back to List
        </button>
      </div>
      <div className="row">
        <div className="col-md-8">
          <div className="card">
            <div className="card-header">
              <h5>Submission Details</h5>
            </div>
            <div className="card-body">
              <div className="row">
                <div className="col-md-6">
                  <p><strong>Name:</strong> {submission.name}</p>
                  <p><strong>Email:</strong> {submission.email}</p>
                  <p><strong>Phone:</strong> {submission.phone}</p>
                  <p><strong>School:</strong> {submission.school_attended}</p>
                </div>
                <div className="col-md-6">
                  <p><strong>Status:</strong>
                    <span className={`badge ms-2 ${submission.status === 'pending' ? 'bg-warning text-dark' :
                      submission.status === 'approved' ? 'bg-success' : 'bg-danger'}`}>
                      {submission.status.charAt(0).toUpperCase() + submission.status.slice(1)}
                    </span>
                  </p>
                  <p><strong>Submitted:</strong> {new Date(submission.created_at).toLocaleString()}</p>
                  <p><strong>Updated:</strong> {new Date(submission.updated_at).toLocaleString()}</p>
                  {submission.reviewed_at && (
                    <p><strong>Reviewed:</strong> {new Date(submission.reviewed_at).toLocaleString()}</p>
                  )}
                </div>
              </div>
              {submission.admin_comment && (
                <div className="mt-3">
                  <strong>Admin Comment:</strong>
                  <div className="alert alert-info mt-2">
                    {submission.admin_comment}
                  </div>
                </div>
              )}
              <div className="mt-3">
                <strong>Profile Image:</strong>
                <div className="mt-2">
                  {submission.image_base64 ? (
                    <img
                      src={submission.image_base64}
                      alt="Profile"
                      style={{ maxWidth: '200px', maxHeight: '200px' }}
                      className="img-thumbnail"
                    />
                  ) : (
                    <span className="text-muted">No image provided</span>
                  )}
                </div>
              </div>
              <div className="mt-3">
                <button
                  className="btn btn-outline-secondary"
                  onClick={downloadPDF}
                >
                  Download Credentials PDF
                </button>
              </div>
              {submission.status === 'pending' && (
                <div className="mt-4">
                  <h6>Review Action</h6>
                  <div className="mb-2">
                    <select
                      className="form-select"
                      value={reviewAction}
                      onChange={e => setReviewAction(e.target.value)}
                    >
                      <option value="">Select Action</option>
                      <option value="approved">Approve</option>
                      <option value="rejected">Reject</option>
                    </select>
                  </div>
                  {reviewAction === 'rejected' && (
                    <div className="mb-2">
                      <textarea
                        className="form-control"
                        placeholder="Enter rejection comment"
                        value={comment}
                        onChange={e => setComment(e.target.value)}
                        rows={2}
                        required
                      />
                    </div>
                  )}
                  <button className="btn btn-primary" onClick={handleReview}>
                    Submit Review
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SubmissionDetail;
