import express from 'express';
import cors from 'cors';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';
import departmentRoutes from './routes/departmentRoutes.js';
import examRoutes from './routes/examRoutes.js';
import examAttemptRoutes from './routes/examAttemptRoutes.js';
import multer from 'multer';    

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();

// Middleware
app.use(cors());
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// Create uploads directory if it doesn't exist
if (!fs.existsSync('uploads')) {
    fs.mkdirSync('uploads');
}

// Routes
import userRoutes from './routes/userRoutes.js';
import adminRoutes from './routes/adminRoutes.js';

app.use('/api/users', userRoutes);
app.use('/api/admins', adminRoutes);
app.use('/api/admin', adminRoutes); // for /api/admin/submissions
app.use('/api/departments', departmentRoutes);
app.use('/api/exams', examRoutes);
app.use('/api/exam-attempts', examAttemptRoutes);


// Error handling middleware
app.use((error, req, res, next) => {
    if (error instanceof multer.MulterError) {
        if (error.code === 'LIMIT_FILE_SIZE') {
            return res.status(400).json({ message: 'File size too large. Maximum 5MB allowed.' });
        }
    }
    if (error.message === 'Only PDF files are allowed for credentials') {
        return res.status(400).json({ message: error.message });
    }
    res.status(500).json({ message: 'Internal server error' });
});

export default app;