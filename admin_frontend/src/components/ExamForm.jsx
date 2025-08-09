// import React, { useState, useEffect } from 'react';
// import axios from 'axios';
// import { useNavigate, useParams } from 'react-router-dom';

// const API_BASE_URL = 'http://localhost:5000/api';

// const ExamForm = ({ token }) => {
//   const [title, setTitle] = useState('');
//   const [description, setDescription] = useState('');
//   const [departmentId, setDepartmentId] = useState('');
//   const [departments, setDepartments] = useState([]);
//   const { id } = useParams();
//   const navigate = useNavigate();

//   useEffect(() => {
//     const fetchDepartments = async () => {
//       try {
//         const response = await axios.get(`${API_BASE_URL}/departments`, {
//           headers: { Authorization: `Bearer ${token}` }
//         });
//         setDepartments(response.data.departments);
//       } catch (error) {
//         console.error('Error fetching departments:', error);
//       }
//     };

//     fetchDepartments();

//     if (id) {
//       const fetchExam = async () => {
//         try {
//           const response = await axios.get(`${API_BASE_URL}/exams/${id}`, {
//             headers: { Authorization: `Bearer ${token}` }
//           });
//           const { title, description, department_id } = response.data.exam;
//           setTitle(title);
//           setDescription(description);
//           setDepartmentId(department_id);
//         } catch (error) {
//           console.error('Error fetching exam:', error);
//         }
//       };

//       fetchExam();
//     }
//   }, [id, token]);

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     try {
//       if (id) {
//         await axios.put(`${API_BASE_URL}/exams/${id}`, { title, description, department_id: departmentId }, {
//           headers: { Authorization: `Bearer ${token}` }
//         });
//       } else {
//         await axios.post(`${API_BASE_URL}/exams`, { title, description, department_id: departmentId }, {
//           headers: { Authorization: `Bearer ${token}` }
//         });
//       }
//       navigate('/exams');
//     } catch (error) {
//       console.error('Error saving exam:', error);
//     }
//   };

//   return (
//     <div className="card">
//       <div className="card-header">
//         <h5>{id ? 'Edit Exam' : 'Add Exam'}</h5>
//       </div>
//       <div className="card-body">
//         <form onSubmit={handleSubmit}>
//           <div className="mb-3">
//             <label className="form-label">Title</label>
//             <input
//               type="text"
//               className="form-control"
//               value={title}
//               onChange={(e) => setTitle(e.target.value)}
//               required
//             />
//           </div>
//           <div className="mb-3">
//             <label className="form-label">Description</label>
//             <textarea
//               className="form-control"
//               value={description}
//               onChange={(e) => setDescription(e.target.value)}
//             />
//           </div>
//           <div className="mb-3">
//             <label className="form-label">Department</label>
//             <select
//               className="form-select"
//               value={departmentId}
//               onChange={(e) => setDepartmentId(e.target.value)}
//               required
//             >
//               <option value="">Select Department</option>
//               {departments.map((department) => (
//                 <option key={department.id} value={department.id}>
//                   {department.name}
//                 </option>
//               ))}
//             </select>
//           </div>
//           <button type="submit" className="btn btn-primary">
//             Save
//           </button>
//         </form>
//       </div>
//     </div>
//   );
// };

// export default ExamForm;



import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate, useParams } from 'react-router-dom';

const API_BASE_URL = 'http://localhost:5000/api';

const ExamForm = ({ token }) => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [departmentId, setDepartmentId] = useState('');
  const [durationMinutes, setDurationMinutes] = useState(60); // Default duration
  const [departments, setDepartments] = useState([]);
  const { id } = useParams();
  const navigate = useNavigate();

  useEffect(() => {
    const fetchDepartments = async () => {
      try {
        const response = await axios.get(`${API_BASE_URL}/departments`, {
          headers: { Authorization: `Bearer ${token}` }
        });
        setDepartments(response.data.departments);
      } catch (error) {
        console.error('Error fetching departments:', error);
      }
    };

    fetchDepartments();

    if (id) {
      const fetchExam = async () => {
        try {
          const response = await axios.get(`${API_BASE_URL}/exams/${id}`, {
            headers: { Authorization: `Bearer ${token}` }
          });
          const { title, description, department_id, duration_minutes } = response.data.exam;
          setTitle(title);
          setDescription(description);
          setDepartmentId(department_id);
          setDurationMinutes(duration_minutes);
        } catch (error) {
          console.error('Error fetching exam:', error);
        }
      };

      fetchExam();
    }
  }, [id, token]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const examData = {
        title,
        description,
        department_id: departmentId,
        duration_minutes: durationMinutes
      };

      if (id) {
        await axios.put(`${API_BASE_URL}/exams/${id}`, examData, {
          headers: { Authorization: `Bearer ${token}` }
        });
      } else {
        await axios.post(`${API_BASE_URL}/exams`, examData, {
          headers: { Authorization: `Bearer ${token}` }
        });
      }
      navigate('/exams');
    } catch (error) {
      console.error('Error saving exam:', error);
    }
  };

  return (
    <div className="card">
      <div className="card-header">
        <h5>{id ? 'Edit Exam' : 'Add Exam'}</h5>
      </div>
      <div className="card-body">
        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label className="form-label">Title</label>
            <input
              type="text"
              className="form-control"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
            />
          </div>
          <div className="mb-3">
            <label className="form-label">Description</label>
            <textarea
              className="form-control"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />
          </div>
          <div className="mb-3">
            <label className="form-label">Department</label>
            <select
              className="form-select"
              value={departmentId}
              onChange={(e) => setDepartmentId(e.target.value)}
              required
            >
              <option value="">Select Department</option>
              {departments.map((department) => (
                <option key={department.id} value={department.id}>
                  {department.name}
                </option>
              ))}
            </select>
          </div>
          <div className="mb-3">
            <label className="form-label">Duration (minutes)</label>
            <input
              type="number"
              className="form-control"
              value={durationMinutes}
              onChange={(e) => setDurationMinutes(e.target.value)}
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

export default ExamForm;
