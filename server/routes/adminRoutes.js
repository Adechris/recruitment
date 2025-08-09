import express from 'express';
import bcrypt from 'bcrypt';
import { getDB } from '../config/db.js';
import { verifyToken, verifyAdmin } from '../middleware/auth.js';
import fs from 'fs';

const router = express.Router();

// Admin Registration
router.post('/register', async (req, res) => {
    try {
        const db = getDB();
        const { firstname, lastname, email, password } = req.body;
        const [existingAdmin] = await db.execute('SELECT id FROM admins WHERE email = ?', [email]);
        if (existingAdmin.length > 0) return res.status(400).json({ message: 'Admin already exists with this email' });
        const hashedPassword = await bcrypt.hash(password, 10);
        const [result] = await db.execute(
            'INSERT INTO admins (firstname, lastname, email, password) VALUES (?, ?, ?, ?)',
            [firstname, lastname, email, hashedPassword]
        );
        res.status(201).json({ message: 'Admin registered successfully', adminId: result.insertId });
    } catch (error) {
        res.status(500).json({ message: 'Internal server error' });
    }
});

// Admin Login
router.post('/login', async (req, res) => {
    try {
        const db = getDB();
        const { email, password } = req.body;
        const [admins] = await db.execute('SELECT * FROM admins WHERE email = ?', [email]);
        if (admins.length === 0) return res.status(401).json({ message: 'Invalid credentials' });
        const admin = admins[0];
        const isPasswordValid = await bcrypt.compare(password, admin.password);
        if (!isPasswordValid) return res.status(401).json({ message: 'Invalid credentials' });
        const jwt = (await import('jsonwebtoken')).default;
        const token = jwt.sign(
            { id: admin.id, email: admin.email, role: admin.role },
            process.env.JWT_SECRET_KEY, // Changed from hardcoded string
            { expiresIn: '7d' }
        );
        res.json({
            message: 'Login successful',
            token,
            admin: {
                id: admin.id,
                firstname: admin.firstname,
                lastname: admin.lastname,
                email: admin.email,
                role: admin.role
            }
        });
    } catch (error) {
        res.status(500).json({ message: 'Internal server error' });
    }
});

// Get all submissions
router.get('/submissions', verifyToken, verifyAdmin, async (req, res) => {
    try {
        const db = getDB();
        const [submissions] = await db.execute(
            `SELECT s.*, u.firstname as user_firstname, u.lastname as user_lastname,
             a.firstname as admin_firstname, a.lastname as admin_lastname
             FROM submissions s
             LEFT JOIN users u ON s.user_id = u.id
             LEFT JOIN admins a ON s.reviewed_by = a.id
             ORDER BY s.created_at DESC`
        );
        res.json({ submissions });
    } catch (error) {
        res.status(500).json({ message: 'Internal server error' });
    }
});

// Approve/Reject submission
router.put('/submissions/:id', verifyToken, verifyAdmin, async (req, res) => {
    try {
        const db = getDB();
        const { id } = req.params;
        const { status, admin_comment } = req.body;
        if (!['approved', 'rejected'].includes(status)) {
            return res.status(400).json({ message: 'Invalid status. Must be approved or rejected' });
        }
        await db.execute(
            `UPDATE submissions SET 
             status = ?, admin_comment = ?, reviewed_by = ?, reviewed_at = CURRENT_TIMESTAMP 
             WHERE id = ?`,
            [status, admin_comment || null, req.user.id, id]
        );
        res.json({ message: `Submission ${status} successfully` });
    } catch (error) {
        res.status(500).json({ message: 'Internal server error' });
    }
});

// Download PDF
router.get('/submissions/:id/pdf', verifyToken, verifyAdmin, async (req, res) => {
    try {
        const db = getDB();
        const { id } = req.params;
        const [submissions] = await db.execute(
            'SELECT credentials_pdf_path, name FROM submissions WHERE id = ?',
            [id]
        );
        if (submissions.length === 0) return res.status(404).json({ message: 'Submission not found' });
        const submission = submissions[0];
        const filePath = submission.credentials_pdf_path;
        if (!fs.existsSync(filePath)) return res.status(404).json({ message: 'PDF file not found' });
        res.download(filePath, `${submission.name}_credentials.pdf`);
    } catch (error) {
        res.status(500).json({ message: 'Internal server error' });
    }
});

// Get a specific submission by ID
router.get('/submissions/:id', verifyToken, verifyAdmin, async (req, res) => {
    try {
        const db = getDB();
        const { id } = req.params;
        const [results] = await db.execute(
            `SELECT s.*, u.firstname as user_firstname, u.lastname as user_lastname,
             a.firstname as admin_firstname, a.lastname as admin_lastname
             FROM submissions s
             LEFT JOIN users u ON s.user_id = u.id
             LEFT JOIN admins a ON s.reviewed_by = a.id
             WHERE s.id = ?`,
            [id]
        );

        if (results.length === 0) {
            return res.status(404).json({ message: 'Submission not found' });
        }

        res.json({ submission: results[0] });
    } catch (error) {
        res.status(500).json({ message: 'Internal server error' });
    }
});


export default router;