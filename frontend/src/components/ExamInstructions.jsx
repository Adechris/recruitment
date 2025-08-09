// import React from 'react';
// import { useNavigate, useParams } from 'react-router-dom';

// const ExamInstructions = () => {
//   const { examId } = useParams();
//   const navigate = useNavigate();

//   const handleStartExam = () => {
//     navigate(`/exams/${examId}/start`);
//   };

//   return (
//     <div className="card">
//       <div className="card-header">
//         <h5>Exam Instructions</h5>
//       </div>
//       <div className="card-body">
//         <p>Read the instructions carefully before starting the exam.</p>
//         <ul>
//           <li>Ensure you have a stable internet connection.</li>
//           <li>Do not refresh the page during the exam.</li>
//           <li>Submit your answers before the time runs out.</li>
//         </ul>
//         <button className="btn btn-primary" onClick={handleStartExam}>
//           Start Exam
//         </button>
//       </div>
//     </div>
//   );
// };

// export default ExamInstructions;


import React from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { BookOpen, Play } from 'lucide-react';

const ExamInstructions = () => {
  const { examId } = useParams();
  const navigate = useNavigate();

  const handleStartExam = () => {
    navigate(`/exams/${examId}/start`);
  };

  return (
    <div className="container-fluid py-5">
      <div className="row justify-content-center">
        <div className="col-md-8 col-lg-6">
          <div className="card border-0 shadow-sm">
            <div className="card-header bg-primary text-white">
              <h5 className="mb-0">
                <BookOpen className="me-2" size={20} />
                Exam Instructions
              </h5>
            </div>
            <div className="card-body">
              <p className="mb-4">Read the instructions carefully before starting the exam.</p>
              <ul className="list-group mb-4">
                <li className="list-group-item">Ensure you have a stable internet connection.</li>
                <li className="list-group-item">Do not refresh the page during the exam.</li>
                <li className="list-group-item">Submit your answers before the time runs out.</li>
              </ul>
              <div className="d-grid">
                <button className="btn btn-primary btn-lg" onClick={handleStartExam}>
                  <Play className="me-2" size={18} />
                  Start Exam
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ExamInstructions;