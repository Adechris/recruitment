import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const API_BASE_URL = 'http://localhost:5000/api';

const ExamList = ({ token }) => {
  const [exams, setExams] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchExams = async () => {
      try {
        const response = await axios.get(`${API_BASE_URL}/exams`, {
          headers: { Authorization: `Bearer ${token}` }
        });
        setExams(response.data.exams);
      } catch (error) {
        console.error('Error fetching exams:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchExams();
  }, [token]);

  const handleDelete = async (id) => {
    try {
      await axios.delete(`${API_BASE_URL}/exams/${id}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setExams(exams.filter(exam => exam.id !== id));
    } catch (error) {
      console.error('Error deleting exam:', error);
    }
  };

  return (
    <div className="card">
      <div className="card-header d-flex justify-content-between align-items-center">
        <h5>Exams</h5>
        <button className="btn btn-primary" onClick={() => navigate('/exams/add')}>
          Add Exam
        </button>
      </div>
      <div className="card-body">
        {loading ? (
          <div className="text-center py-4">
            <div className="spinner-border" role="status">
              <span className="visually-hidden">Loading...</span>
            </div>
          </div>
        ) : exams.length === 0 ? (
          <div className="text-center py-4">
            <p className="text-muted">No exams found</p>
          </div>
        ) : (
          <div className="table-responsive">
            <table className="table table-striped table-hover">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Title</th>
                  <th>Department</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {exams.map((exam) => (
                  <tr key={exam.id}>
                    <td>{exam.id}</td>
                    <td>{exam.title}</td>
                    <td>{exam.department_name}</td>
                    <td>
                      <div className="btn-group btn-group-sm">
                        <button className="btn btn-outline-primary" onClick={() => navigate(`/exams/edit/${exam.id}`)}>
                          Edit
                        </button>
                        <button className="btn btn-outline-danger" onClick={() => handleDelete(exam.id)}>
                          Delete
                        </button>
                        <button className="btn btn-outline-info" onClick={() => navigate(`/exams/${exam.id}/questions`)}>
                          Questions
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
  );
};

export default ExamList;
