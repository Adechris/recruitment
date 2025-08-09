import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate, useParams } from 'react-router-dom';

const API_BASE_URL = 'http://localhost:5000/api';

const ExamInterface = ({ token }) => {
  const { examId } = useParams();
  const [questions, setQuestions] = useState([]);
  const [answers, setAnswers] = useState({});
  const [loading, setLoading] = useState(true);
  const [timeLeft, setTimeLeft] = useState(0);
  const [attemptId, setAttemptId] = useState(null);
  const [error, setError] = useState(null);
  const [examStarted, setExamStarted] = useState(false);
  const [examInfo, setExamInfo] = useState(null);
  const navigate = useNavigate();

  // First, fetch exam details and questions without starting the attempt
  useEffect(() => {
    const fetchExamData = async () => {
      try {
        // Fetch exam details
        const examResponse = await axios.get(`${API_BASE_URL}/exams/${examId}`, {
          headers: { Authorization: `Bearer ${token}` }
        });
        
        setExamInfo(examResponse.data.exam);

        // Fetch questions
        const questionsResponse = await axios.get(`${API_BASE_URL}/exams/${examId}/questions`, {
          headers: { Authorization: `Bearer ${token}` }
        });
        setQuestions(questionsResponse.data.questions);
        
      } catch (error) {
        console.error('Error fetching exam data:', error);
        if (error.response?.data?.message) {
          setError(error.response.data.message);
        } else {
          setError('Failed to load exam. Please try again.');
        }
      } finally {
        setLoading(false);
      }
    };

    fetchExamData();
  }, [examId, token]);

  // Timer effect - only runs when exam is started
  useEffect(() => {
    if (examStarted && timeLeft > 0) {
      const timer = setInterval(() => {
        setTimeLeft(prevTime => prevTime - 1);
      }, 1000);

      return () => clearInterval(timer);
    } else if (timeLeft === 0 && attemptId && examStarted) {
      // Auto-submit when time runs out
      handleSubmitExam();
    }
  }, [timeLeft, attemptId, examStarted]);

  const startExamAttempt = async () => {
    try {
      setLoading(true);
      
      // Start the exam attempt
      const attemptResponse = await axios.post(`${API_BASE_URL}/exam-attempts/start`, {
        exam_id: parseInt(examId)
      }, {
        headers: { Authorization: `Bearer ${token}` }
      });
      
      const newAttemptId = attemptResponse.data.attemptId;
      setAttemptId(newAttemptId);
      setExamStarted(true);
      
      // Set the timer
      if (examInfo) {
        setTimeLeft(examInfo.duration_minutes * 60);
      }
      
    } catch (error) {
      console.error('Error starting exam attempt:', error);
      if (error.response?.status === 400 && error.response?.data?.message?.includes('already taken')) {
        setError('You have already taken this exam. You cannot retake it.');
      } else if (error.response?.data?.message) {
        setError(error.response.data.message);
      } else {
        setError('Failed to start exam. Please try again.');
      }
    } finally {
      setLoading(false);
    }
  };

  const handleAnswerChange = (questionId, selectedOption) => {
    setAnswers({ ...answers, [questionId]: selectedOption });
  };

  const handleSubmitExam = async () => {
    if (!attemptId) {
      console.error('No attempt ID available');
      setError('No active exam attempt found');
      return;
    }

    try {
      const answerArray = Object.keys(answers).map(questionId => ({
        question_id: parseInt(questionId),
        selected_option: answers[questionId]
      }));

      const response = await axios.post(`${API_BASE_URL}/exam-attempts/submit`, {
        attempt_id: attemptId,
        answers: answerArray
      }, {
        headers: { Authorization: `Bearer ${token}` }
      });

      console.log('Exam submitted successfully:', response.data);
      alert(`Exam submitted successfully! Your score will be available soon.`);
      navigate('/dashboard');
    } catch (error) {
      console.error('Error submitting exam:', error.response ? error.response.data : error.message);
      setError(error.response?.data?.message || 'Failed to submit exam. Please try again.');
    }
  };

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
  };

  if (loading) {
    return (
      <div className="text-center py-4">
        <div className="spinner-border" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
      </div>
    );
  }

  if (error) {
    return (
    <div className="alert alert-warning" role="alert">
  <h4 className="alert-heading">Exam Already Submitted</h4>
  <p>You have already submitted your answers for this exam. You cannot retake it at this time.</p>
  <button className="btn btn-secondary" onClick={() => navigate('/dashboard')}>
    Back to Dashboard
  </button>
</div>

    );
  }

  // Show exam preview before starting
  if (!examStarted && examInfo) {
    return (
      <div className="card">
        <div className="card-header">
          <h5 className="mb-0">Exam: {examInfo.title}</h5>
        </div>
        <div className="card-body">
          <div className="row">
            <div className="col-md-6">
              <h6>Exam Details:</h6>
              <ul className="list-unstyled">
                <li><strong>Description:</strong> {examInfo.description}</li>
                <li><strong>Duration:</strong> {examInfo.duration_minutes} minutes</li>
                <li><strong>Total Questions:</strong> {questions.length}</li>
              </ul>
            </div>
            <div className="col-md-6">
              <div className="alert alert-info">
                <h6 className="alert-heading">Instructions:</h6>
                <ul className="mb-0 small">
                  <li>You have {examInfo.duration_minutes} minutes to complete this exam</li>
                  <li>Once started, the timer cannot be paused</li>
                  <li>You can only take this exam once</li>
                  <li>Make sure you have a stable internet connection</li>
                  <li>Your exam will be auto-submitted when time runs out</li>
                </ul>
              </div>
            </div>
          </div>
          
          <div className="text-center mt-4">
            <button 
              className="btn btn-success btn-lg" 
              onClick={startExamAttempt}
            >
              Start Exam
            </button>
            <div className="mt-2">
              <button 
                className="btn btn-outline-secondary" 
                onClick={() => navigate('/dashboard')}
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Show exam questions once started
  return (
    <div className="card">
      <div className="card-header d-flex justify-content-between align-items-center">
        <h5 className="mb-0">{examInfo?.title}</h5>
        <div className={`badge ${timeLeft < 300 ? 'bg-danger' : 'bg-primary'} fs-6`}>
          Time Left: {formatTime(timeLeft)}
        </div>
      </div>
      <div className="card-body">
        {questions.map((question, index) => (
          <div key={question.id} className="mb-4 border-bottom pb-3">
            <p className="fw-bold mb-3">
              {index + 1}. {question.question_text}
            </p>
            <div className="form-check mb-2">
              <input
                className="form-check-input"
                type="radio"
                name={`question-${question.id}`}
                id={`option-a-${question.id}`}
                value="A"
                checked={answers[question.id] === 'A'}
                onChange={() => handleAnswerChange(question.id, 'A')}
              />
              <label className="form-check-label" htmlFor={`option-a-${question.id}`}>
                A. {question.option_a}
              </label>
            </div>
            <div className="form-check mb-2">
              <input
                className="form-check-input"
                type="radio"
                name={`question-${question.id}`}
                id={`option-b-${question.id}`}
                value="B"
                checked={answers[question.id] === 'B'}
                onChange={() => handleAnswerChange(question.id, 'B')}
              />
              <label className="form-check-label" htmlFor={`option-b-${question.id}`}>
                B. {question.option_b}
              </label>
            </div>
            <div className="form-check mb-2">
              <input
                className="form-check-input"
                type="radio"
                name={`question-${question.id}`}
                id={`option-c-${question.id}`}
                value="C"
                checked={answers[question.id] === 'C'}
                onChange={() => handleAnswerChange(question.id, 'C')}
              />
              <label className="form-check-label" htmlFor={`option-c-${question.id}`}>
                C. {question.option_c}
              </label>
            </div>
            <div className="form-check mb-2">
              <input
                className="form-check-input"
                type="radio"
                name={`question-${question.id}`}
                id={`option-d-${question.id}`}
                value="D"
                checked={answers[question.id] === 'D'}
                onChange={() => handleAnswerChange(question.id, 'D')}
              />
              <label className="form-check-label" htmlFor={`option-d-${question.id}`}>
                D. {question.option_d}
              </label>
            </div>
          </div>
        ))}
        <div className="d-flex justify-content-between align-items-center mt-4">
          <div className="text-muted">
            Questions answered: {Object.keys(answers).length} / {questions.length}
          </div>
          <button 
            className="btn btn-primary btn-lg" 
            onClick={handleSubmitExam}
            disabled={!attemptId}
          >
            Submit Exam
          </button>
        </div>
      </div>
    </div>
  );
};

export default ExamInterface;