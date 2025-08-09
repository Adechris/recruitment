// examAttemptRoutes.js
import express from 'express';
import { getDB } from '../config/db.js';
import { verifyToken } from '../middleware/auth.js';

const router = express.Router();

// Start an exam attempt
router.post('/start', verifyToken, async (req, res) => {
    try {
        const db = getDB();
        const { exam_id } = req.body;

        if (!exam_id) {
            return res.status(400).json({ message: 'Exam ID is required' });
        }

        // Check if the user has already taken the exam
        const [existingAttempts] = await db.execute(
            'SELECT * FROM exam_attempts WHERE user_id = ? AND exam_id = ?',
            [req.user.id, exam_id]
        );

        if (existingAttempts.length > 0) {
            return res.status(400).json({ message: 'You have already taken this exam' });
        }

        const [result] = await db.execute(
            'INSERT INTO exam_attempts (user_id, exam_id) VALUES (?, ?)',
            [req.user.id, exam_id]
        );

        res.status(201).json({ message: 'Exam attempt started successfully', attemptId: result.insertId });
    } catch (error) {
        res.status(500).json({ message: 'Internal server error' });
    }
});

// Submit answers for an exam attempt
router.post('/submit', verifyToken, async (req, res) => {
    try {
        const db = getDB();
        const { attempt_id, answers } = req.body;

        if (!attempt_id || !answers || !Array.isArray(answers)) {
            return res.status(400).json({ message: 'Attempt ID and answers are required' });
        }

        // Check if the attempt belongs to the user
        const [attempts] = await db.execute(
            'SELECT * FROM exam_attempts WHERE id = ? AND user_id = ?',
            [attempt_id, req.user.id]
        );

        if (attempts.length === 0) {
            return res.status(404).json({ message: 'Exam attempt not found' });
        }

        const attempt = attempts[0];

        // Check if the exam attempt has already been completed
        if (attempt.completed_at) {
            return res.status(400).json({ message: 'This exam attempt has already been completed' });
        }

        let score = 0;

        // Process each answer
        for (const answer of answers) {
            const { question_id, selected_option } = answer;

            // Get the correct option for the question
            const [questions] = await db.execute('SELECT correct_option FROM questions WHERE id = ?', [question_id]);

            if (questions.length === 0) {
                continue; // Skip if question not found
            }

            const question = questions[0];
            const isCorrect = selected_option === question.correct_option;

            if (isCorrect) {
                score++;
            }

            // Save the answer
            await db.execute(
                'INSERT INTO exam_answers (attempt_id, question_id, selected_option, is_correct) VALUES (?, ?, ?, ?)',
                [attempt_id, question_id, selected_option, isCorrect]
            );
        }

        // Update the exam attempt with the score and mark as completed
        await db.execute(
            'UPDATE exam_attempts SET score = ?, completed_at = CURRENT_TIMESTAMP WHERE id = ?',
            [score, attempt_id]
        );

        res.json({ message: 'Exam answers submitted successfully', score });
    } catch (error) {
        res.status(500).json({ message: 'Internal server error' });
    }
});

// Get all exam attempts for a user
router.get('/', verifyToken, async (req, res) => {
    try {
        const db = getDB();
        const [attempts] = await db.execute(`
            SELECT ea.*, e.title as exam_title, e.description as exam_description, d.name as department_name
            FROM exam_attempts ea
            JOIN exams e ON ea.exam_id = e.id
            JOIN departments d ON e.department_id = d.id
            WHERE ea.user_id = ?
            ORDER BY ea.started_at DESC
        `, [req.user.id]);
        res.json({ attempts });
    } catch (error) {
        res.status(500).json({ message: 'Internal server error' });
    }
});

// Get a specific exam attempt
router.get('/:id', verifyToken, async (req, res) => {
    try {
        const db = getDB();
        const { id } = req.params;
        const [attempts] = await db.execute(`
            SELECT ea.*, e.title as exam_title, e.description as exam_description, d.name as department_name
            FROM exam_attempts ea
            JOIN exams e ON ea.exam_id = e.id
            JOIN departments d ON e.department_id = d.id
            WHERE ea.id = ? AND ea.user_id = ?
        `, [id, req.user.id]);

        if (attempts.length === 0) {
            return res.status(404).json({ message: 'Exam attempt not found' });
        }

        res.json({ attempt: attempts[0] });
    } catch (error) {
        res.status(500).json({ message: 'Internal server error' });
    }
});

// Get answers for a specific exam attempt
router.get('/:attempt_id/answers', verifyToken, async (req, res) => {
    try {
        const db = getDB();
        const { attempt_id } = req.params;

        // Check if the attempt belongs to the user
        const [attempts] = await db.execute(
            'SELECT * FROM exam_attempts WHERE id = ? AND user_id = ?',
            [attempt_id, req.user.id]
        );

        if (attempts.length === 0) {
            return res.status(404).json({ message: 'Exam attempt not found' });
        }

        const [answers] = await db.execute(`
            SELECT ea.*, q.question_text, q.option_a, q.option_b, q.option_c, q.option_d, q.correct_option
            FROM exam_answers ea
            JOIN questions q ON ea.question_id = q.id
            WHERE ea.attempt_id = ?
        `, [attempt_id]);

        res.json({ answers });
    } catch (error) {
        res.status(500).json({ message: 'Internal server error' });
    }
});

export default router;
