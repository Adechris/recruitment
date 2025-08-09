import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate, useParams } from 'react-router-dom';

const API_BASE_URL = 'http://localhost:5000/api';

const DepartmentForm = ({ token }) => {
  const [name, setName] = useState('');
  const { id } = useParams();
  const navigate = useNavigate();

  useEffect(() => {
    if (id) {
      const fetchDepartment = async () => {
        try {
          const response = await axios.get(`${API_BASE_URL}/departments/${id}`, {
            headers: { Authorization: `Bearer ${token}` }
          });
          setName(response.data.department.name);
        } catch (error) {
          console.error('Error fetching department:', error);
        }
      };

      fetchDepartment();
    }
  }, [id, token]);

  // const handleSubmit = async (e) => {
  //   e.preventDefault();
  //   try {
  //     if (id) {
  //       await axios.put(`${API_BASE_URL}/departments/${id}`, { name }, {
  //         headers: { Authorization: `Bearer ${token}` }
  //       });
  //     } else {
  //       await axios.post(`${API_BASE_URL}/departments`, { name }, {
  //         headers: { Authorization: `Bearer ${token}` }
  //       });
  //     }
  //     navigate('/departments');
  //   } catch (error) {
  //     console.error('Error saving department:', error);
  //   }
  // };
const handleSubmit = async (e) => {
  e.preventDefault();
  console.log('Token:', token); // Debug log
  try {
    if (id) {
      const response = await axios.put(`${API_BASE_URL}/departments/${id}`, { name }, {
        headers: { Authorization: `Bearer ${token}` }
      });
      console.log('Update response:', response); // Debug log
    } else {
      const response = await axios.post(`${API_BASE_URL}/departments`, { name }, {
        headers: { Authorization: `Bearer ${token}` }
      });
      console.log('Create response:', response); // Debug log
    }
    navigate('/departments');
  } catch (error) {
    console.error('Error saving department:', error.response?.data || error); // Better error logging
  }
};
  return (
    <div className="card">
      <div className="card-header">
        <h5>{id ? 'Edit Department' : 'Add Department'}</h5>
      </div>
      <div className="card-body">
        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label className="form-label">Name</label>
            <input
              type="text"
              className="form-control"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </div>
          <button type="submit" className="btn btn-primary">
            Save
          </button>
        </form>
      </div>
    </div>
  );
};

export default DepartmentForm;
