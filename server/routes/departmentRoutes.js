// departmentRoutes.js
import express from 'express';
import { getDB } from '../config/db.js';
import { verifyToken, verifyAdmin } from '../middleware/auth.js';

const router = express.Router();

// Create a new department
router.post('/', verifyToken, verifyAdmin, async (req, res) => {
    try {
        const db = getDB();
        const { name } = req.body;

        if (!name) {
            return res.status(400).json({ message: 'Department name is required' });
        }

        const [existingDepartment] = await db.execute('SELECT id FROM departments WHERE name = ?', [name]);
        if (existingDepartment.length > 0) {
            return res.status(400).json({ message: 'Department already exists with this name' });
        }

        const [result] = await db.execute(
            'INSERT INTO departments (name) VALUES (?)',
            [name]
        );

        res.status(201).json({ message: 'Department created successfully', departmentId: result.insertId });
    } catch (error) {
        res.status(500).json({ message: 'Internal server error' });
    }
});

// Get all departments
router.get('/', verifyToken, async (req, res) => {
    try {
        const db = getDB();
        const [departments] = await db.execute('SELECT * FROM departments');
        res.json({ departments });
    } catch (error) {
        res.status(500).json({ message: 'Internal server error' });
    }
});

// Get a specific department
router.get('/:id', verifyToken, async (req, res) => {
    try {
        const db = getDB();
        const { id } = req.params;
        const [departments] = await db.execute('SELECT * FROM departments WHERE id = ?', [id]);

        if (departments.length === 0) {
            return res.status(404).json({ message: 'Department not found' });
        }

        res.json({ department: departments[0] });
    } catch (error) {
        res.status(500).json({ message: 'Internal server error' });
    }
});

// Update a department
router.put('/:id', verifyToken, verifyAdmin, async (req, res) => {
    try {
        const db = getDB();
        const { id } = req.params;
        const { name } = req.body;

        if (!name) {
            return res.status(400).json({ message: 'Department name is required' });
        }

        const [existingDepartment] = await db.execute('SELECT id FROM departments WHERE name = ? AND id != ?', [name, id]);
        if (existingDepartment.length > 0) {
            return res.status(400).json({ message: 'Department already exists with this name' });
        }

        await db.execute('UPDATE departments SET name = ? WHERE id = ?', [name, id]);
        res.json({ message: 'Department updated successfully' });
    } catch (error) {
        res.status(500).json({ message: 'Internal server error' });
    }
});

// Delete a department
router.delete('/:id', verifyToken, verifyAdmin, async (req, res) => {
    try {
        const db = getDB();
        const { id } = req.params;
        await db.execute('DELETE FROM departments WHERE id = ?', [id]);
        res.json({ message: 'Department deleted successfully' });
    } catch (error) {
        res.status(500).json({ message: 'Internal server error' });
    }
});

export default router;
