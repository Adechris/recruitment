// src/components/Profile.jsx
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Mail, User, Edit } from 'lucide-react';

const Profile = ({ user }) => {
  const navigate = useNavigate();

  const handleNavigateToUpdate = () => {
    navigate('/update-profile');
  };

  return (
    <div className="container d-flex align-items-center justify-content-center">
      <div className="row w-100 rounded-4 overflow-hidden bg-white shadow">
        <div className="col-lg-8 col-md-10 p-5 d-flex flex-column justify-content-center">
          <div className="mb-4">
            <h2 className="fw-bold mb-2">Profile</h2>
            <p className="text-muted">View your profile information</p>
          </div>

          <div className="mb-3">
            <label className="form-label fw-semibold">First Name</label>
            <div className="input-group">
              <span className="input-group-text border-end-0 bg-transparent">
                <User size={18} className="text-muted" />
              </span>
              <input
                type="text"
                className="form-control border-start-0 ps-0 bg-transparent"
                value={user?.firstname || ''}
                readOnly
              />
            </div>
          </div>

          <div className="mb-3">
            <label className="form-label fw-semibold">Last Name</label>
            <div className="input-group">
              <span className="input-group-text border-end-0 bg-transparent">
                <User size={18} className="text-muted" />
              </span>
              <input
                type="text"
                className="form-control border-start-0 ps-0 bg-transparent"
                value={user?.lastname || ''}
                readOnly
              />
            </div>
          </div>

          <div className="mb-3">
            <label className="form-label fw-semibold">Email Address</label>
            <div className="input-group">
              <span className="input-group-text border-end-0 bg-transparent">
                <Mail size={18} className="text-muted" />
              </span>
              <input
                type="email"
                className="form-control border-start-0 ps-0 bg-transparent"
                value={user?.email || ''}
                readOnly
              />
            </div>
          </div>

          <div className="d-flex justify-content-end">
            <button
              type="button"
              className="btn btn-outline-primary d-flex align-items-center"
              onClick={handleNavigateToUpdate}
            >
              <Edit size={18} className="me-2" />
              Edit Profile
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
