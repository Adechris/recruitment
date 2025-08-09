import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate, useParams } from 'react-router-dom';

const API_BASE_URL = 'http://localhost:5000/api';

const QuestionForm = ({ token }) => {
  const [questionText, setQuestionText] = useState('');
  const [optionA, setOptionA] = useState('');
  const [optionB, setOptionB] = useState('');
  const [optionC, setOptionC] = useState('');
  const [optionD, setOptionD] = useState('');
  const [correctOption, setCorrectOption] = useState('A');
  const { examId, id } = useParams();
  const navigate = useNavigate();

  useEffect(() => {
    if (id) {
      const fetchQuestion = async () => {
        try {
          const response = await axios.get(`${API_BASE_URL}/exams/questions/${id}`, {
            headers: { Authorization: `Bearer ${token}` }
          });
          const { question_text, option_a, option_b, option_c, option_d, correct_option } = response.data.question;
          setQuestionText(question_text);
          setOptionA(option_a);
          setOptionB(option_b);
          setOptionC(option_c);
          setOptionD(option_d);
          setCorrectOption(correct_option);
        } catch (error) {
          console.error('Error fetching question:', error);
        }
      };

      fetchQuestion();
    }
  }, [id, token]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const questionData = {
        question_text: questionText,
        option_a: optionA,
        option_b: optionB,
        option_c: optionC,
        option_d: optionD,
        correct_option: correctOption
      };

      if (id) {
        await axios.put(`${API_BASE_URL}/exams/questions/${id}`, questionData, {
          headers: { Authorization: `Bearer ${token}` }
        });
      } else {
        await axios.post(`${API_BASE_URL}/exams/${examId}/questions`, questionData, {
          headers: { Authorization: `Bearer ${token}` }
        });
      }
      navigate(`/exams/${examId}/questions`);
    } catch (error) {
      console.error('Error saving question:', error);
    }
  };

  return (
    <div className="card">
      <div className="card-header">
        <h5>{id ? 'Edit Question' : 'Add Question'}</h5>
      </div>
      <div className="card-body">
        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label className="form-label">Question Text</label>
            <textarea
              className="form-control"
              value={questionText}
              onChange={(e) => setQuestionText(e.target.value)}
              required
            />
          </div>
          <div className="mb-3">
            <label className="form-label">Option A</label>
            <input
              type="text"
              className="form-control"
              value={optionA}
              onChange={(e) => setOptionA(e.target.value)}
              required
            />
          </div>
          <div className="mb-3">
            <label className="form-label">Option B</label>
            <input
              type="text"
              className="form-control"
              value={optionB}
              onChange={(e) => setOptionB(e.target.value)}
              required
            />
          </div>
          <div className="mb-3">
            <label className="form-label">Option C</label>
            <input
              type="text"
              className="form-control"
              value={optionC}
              onChange={(e) => setOptionC(e.target.value)}
              required
            />
          </div>
          <div className="mb-3">
            <label className="form-label">Option D</label>
            <input
              type="text"
              className="form-control"
              value={optionD}
              onChange={(e) => setOptionD(e.target.value)}
              required
            />
          </div>
          <div className="mb-3">
            <label className="form-label">Correct Option</label>
            <select
              className="form-select"
              value={correctOption}
              onChange={(e) => setCorrectOption(e.target.value)}
              required
            >
              <option value="A">A</option>
              <option value="B">B</option>
              <option value="C">C</option>
              <option value="D">D</option>
            </select>
          </div>
          <button type="submit" className="btn btn-primary">
            Save
          </button>
        </form>
      </div>
    </div>
  );
};

export default QuestionForm;
