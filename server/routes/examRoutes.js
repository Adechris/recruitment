// examRoutes.js
import express from 'express';
import { getDB } from '../config/db.js';
import { verifyToken, verifyAdmin } from '../middleware/auth.js';

const router = express.Router();

// Create a new exam
// router.post('/', verifyToken, verifyAdmin, async (req, res) => {
//     try {
//         const db = getDB();
//         const { title, description, department_id } = req.body;

//         if (!title || !department_id) {
//             return res.status(400).json({ message: 'Title and department_id are required' });
//         }

//         const [result] = await db.execute(
//             'INSERT INTO exams (title, description, department_id, created_by) VALUES (?, ?, ?, ?)',
//             [title, description, department_id, req.user.id]
//         );

//         res.status(201).json({ message: 'Exam created successfully', examId: result.insertId });
//     } catch (error) {
//         res.status(500).json({ message: 'Internal server error' });
//     }
// });
// Example of creating an exam
router.post('/', verifyToken, verifyAdmin, async (req, res) => {
    try {
        const db = getDB();
        const { title, description, department_id, duration_minutes } = req.body;

        if (!title || !department_id || !duration_minutes) {
            return res.status(400).json({ message: 'Title, department_id, and duration_minutes are required' });
        }

        const [result] = await db.execute(
            'INSERT INTO exams (title, description, department_id, duration_minutes, created_by) VALUES (?, ?, ?, ?, ?)',
            [title, description, department_id, duration_minutes, req.user.id]
        );

        res.status(201).json({ message: 'Exam created successfully', examId: result.insertId });
    } catch (error) {
        res.status(500).json({ message: 'Internal server error' });
    }
});
  


// Get all exams
router.get('/', verifyToken, async (req, res) => {
    try {
        const db = getDB();
        const [exams] = await db.execute(`
            SELECT e.*, d.name as department_name
            FROM exams e
            JOIN departments d ON e.department_id = d.id
        `);
        res.json({ exams });
    } catch (error) {
        res.status(500).json({ message: 'Internal server error' });
    }
});

// Get a specific exam
// router.get('/:id', verifyToken, async (req, res) => {
//     try {
//         const db = getDB();
//         const { id } = req.params;
//         const [exams] = await db.execute(`
//             SELECT e.*, d.name as department_name
//             FROM exams e
//             JOIN departments d ON e.department_id = d.id
//             WHERE e.id = ?
//         `, [id]);

//         if (exams.length === 0) {
//             return res.status(404).json({ message: 'Exam not found' });
//         }

//         res.json({ exam: exams[0] });
//     } catch (error) {
//         res.status(500).json({ message: 'Internal server error' });
//     }
// });

// Example of fetching an exam
router.get('/:id', verifyToken, async (req, res) => {
    try {
        const db = getDB();
        const { id } = req.params;
        const [exams] = await db.execute(`
            SELECT e.*, d.name as department_name, duration_minutes
            FROM exams e
            JOIN departments d ON e.department_id = d.id
            WHERE e.id = ?
        `, [id]);

        if (exams.length === 0) {
            return res.status(404).json({ message: 'Exam not found' });
        }

        res.json({ exam: exams[0] });
    } catch (error) {
        res.status(500).json({ message: 'Internal server error' });
    }
});


// Update an exam
router.put('/:id', verifyToken, verifyAdmin, async (req, res) => {
    try {
        const db = getDB();
        const { id } = req.params;
        const { title, description, department_id, duration_minutes } = req.body;

        if (!title || !department_id) {
            return res.status(400).json({ message: 'Title and department_id are required' });
        }

        await db.execute(
            'UPDATE exams SET title = ?, description = ?, department_id = ?, duration_minutes = ? WHERE id = ?',
            [title, description, department_id,duration_minutes, id]
        );

        res.json({ message: 'Exam updated successfully' });
    } catch (error) {
        res.status(500).json({ message: 'Internal server error' });
    }
});

// Delete an exam
router.delete('/:id', verifyToken, verifyAdmin, async (req, res) => {
    try {
        const db = getDB();
        const { id } = req.params;
        await db.execute('DELETE FROM exams WHERE id = ?', [id]);
        res.json({ message: 'Exam deleted successfully' });
    } catch (error) {
        res.status(500).json({ message: 'Internal server error' });
    }
});

// Check activation status of exams/interviews for a user
// router.get('/check-activation-status/:userId', verifyToken, async (req, res) => {
//     try {
//         const db = getDB();
//         const { userId } = req.params;

//         // Check exams activation status
//         const [exams] = await db.execute(
//             'SELECT is_activated FROM exams WHERE department_id = (SELECT department_id FROM users WHERE id = ?)',
//             [userId]
//         );

//         // Assuming you have a similar table for interviews
//         const [interviews] = await db.execute(
//             'SELECT is_activated FROM interviews WHERE department_id = (SELECT department_id FROM users WHERE id = ?)',
//             [userId]
//         );

//         res.json({
//             examActivated: exams.length > 0 ? exams[0].is_activated : false,
//             interviewActivated: interviews.length > 0 ? interviews[0].is_activated : false
//         });
//     } catch (error) {
//         console.error('Error checking activation status:', error);
//         res.status(500).json({ message: 'Internal server error' });
//     }
// });

router.get('/check-activation-status', verifyToken, async (req, res) => {
    try {
        const db = getDB();
        // Get userId from the verified token instead of URL parameter
        const userId = req.user.id; // Assuming your verifyToken middleware sets req.user

        console.log('Checking activation for userId:', userId); // Debug log

        // First, get the user's department_id
        const [userResult] = await db.execute(
            'SELECT department_id FROM users WHERE id = ?',
            [userId]
        );

        if (userResult.length === 0) {
            return res.status(404).json({ message: 'User not found' });
        }

        const departmentId = userResult[0].department_id;
        console.log('User department_id:', departmentId); // Debug log

        // Check exams activation status
        const [exams] = await db.execute(
            'SELECT is_activated FROM exams WHERE department_id = ? LIMIT 1',
            [departmentId]
        );

        // Check interviews activation status  
        const [interviews] = await db.execute(
            'SELECT is_activated FROM interviews WHERE department_id = ? LIMIT 1',
            [departmentId]
        );

        const response = {
            examActivated: exams.length > 0 ? Boolean(exams[0].is_activated) : false,
            interviewActivated: interviews.length > 0 ? Boolean(interviews[0].is_activated) : false,
            departmentId: departmentId, // Add this for debugging
            examCount: exams.length,
            interviewCount: interviews.length
        };

        console.log('Activation status response:', response); // Debug log
        res.json(response);

    } catch (error) {
        console.error('Error checking activation status:', error);
        res.status(500).json({ 
            message: 'Internal server error',
            error: error.message 
        });
    }
});


// Toggle exam activation status
router.patch('/:id/toggle-activation', verifyToken, verifyAdmin, async (req, res) => {
    try {
        const db = getDB();
        const { id } = req.params;

        // Fetch the current activation status
        const [exams] = await db.execute('SELECT is_activated FROM exams WHERE id = ?', [id]);
        if (exams.length === 0) {
            return res.status(404).json({ message: 'Exam not found' });
        }

        const currentStatus = exams[0].is_activated;

        // Toggle the activation status
        await db.execute('UPDATE exams SET is_activated = ? WHERE id = ?', [!currentStatus, id]);

        res.json({ message: 'Exam activation status updated successfully', isActivated: !currentStatus });
    } catch (error) {
        res.status(500).json({ message: 'Internal server error' });
    }
});



// Add a question to an exam
router.post('/:exam_id/questions', verifyToken, verifyAdmin, async (req, res) => {
    try {
        const db = getDB();
        const { exam_id } = req.params;
        const { question_text, option_a, option_b, option_c, option_d, correct_option } = req.body;

        if (!question_text || !option_a || !option_b || !option_c || !option_d || !correct_option) {
            return res.status(400).json({ message: 'All question fields are required' });
        }

        const [result] = await db.execute(
            'INSERT INTO questions (exam_id, question_text, option_a, option_b, option_c, option_d, correct_option) VALUES (?, ?, ?, ?, ?, ?, ?)',
            [exam_id, question_text, option_a, option_b, option_c, option_d, correct_option]
        );

        res.status(201).json({ message: 'Question added successfully', questionId: result.insertId });
    } catch (error) {
        res.status(500).json({ message: 'Internal server error' });
    }
});

// Get all questions for an exam
router.get('/:exam_id/questions', verifyToken, async (req, res) => {
    try {
        const db = getDB();
        const { exam_id } = req.params;
        const [questions] = await db.execute('SELECT * FROM questions WHERE exam_id = ?', [exam_id]);
        res.json({ questions });
    } catch (error) {
        res.status(500).json({ message: 'Internal server error' });
    }
});

// Update a question
router.put('/questions/:id', verifyToken, verifyAdmin, async (req, res) => {
    try {
        const db = getDB();
        const { id } = req.params;
        const { question_text, option_a, option_b, option_c, option_d, correct_option } = req.body;

        if (!question_text || !option_a || !option_b || !option_c || !option_d || !correct_option) {
            return res.status(400).json({ message: 'All question fields are required' });
        }

        await db.execute(
            'UPDATE questions SET question_text = ?, option_a = ?, option_b = ?, option_c = ?, option_d = ?, correct_option = ? WHERE id = ?',
            [question_text, option_a, option_b, option_c, option_d, correct_option, id]
        );

        res.json({ message: 'Question updated successfully' });
    } catch (error) {
        res.status(500).json({ message: 'Internal server error' });
    }
});

// Delete a question
router.delete('/questions/:id', verifyToken, verifyAdmin, async (req, res) => {
    try {
        const db = getDB();
        const { id } = req.params;
        await db.execute('DELETE FROM questions WHERE id = ?', [id]);
        res.json({ message: 'Question deleted successfully' });
    } catch (error) {
        res.status(500).json({ message: 'Internal server error' });
    }
});

export default router;
