import express from 'express';
import cors from 'cors';
import mysql from 'mysql2/promise';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import multer from 'multer';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 5000;
const JWT_SECRET = 'your_jwt_secret_key_2024';

// Middleware
app.use(cors());
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// Create uploads directory if it doesn't exist
if (!fs.existsSync('uploads')) {
    fs.mkdirSync('uploads');
}

// Database connection
const dbConfig = {
    host: 'localhost',
    user: 'root',
    password: '',
    database: 'credentials_system'
};

let db;
const connectDB = async () => {
    try {
        db = await mysql.createConnection(dbConfig);
        console.log('Database connected successfully');
    } catch (error) {
        console.error('Database connection failed:', error);
        process.exit(1);
    }
};

// Multer configuration for PDF uploads
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, 'uploads/');
    },
    filename: (req, file, cb) => {
        const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
        cb(null, file.fieldname + '-' + uniqueSuffix + path.extname(file.original));
    }
});

const upload = multer({
    storage: storage,
    limits: {
        fileSize: 5 * 1024 * 1024 // 5MB limit
    },
    fileFilter: (req, file, cb) => {
        if (file.fieldname === 'credentials' && file.mimetype === 'application/pdf') {
            cb(null, true);
        } else if (file.fieldname === 'credentials') {
            cb(new Error('Only PDF files are allowed for credentials'));
        } else {
            cb(null, true);
        }
    }
});

// Middleware to verify JWT token
const verifyToken = (req, res, next) => {
    const token = req.headers.authorization?.split(' ')[1];
    
    if (!token) {
        return res.status(401).json({ message: 'Access token required' });
    }
    
    try {
        const decoded = jwt.verify(token, JWT_SECRET);
        req.user = decoded;
        next();
    } catch (error) {
        return res.status(403).json({ message: 'Invalid or expired token' });
    }
};

// Middleware to verify admin role
const verifyAdmin = (req, res, next) => {
    if (req.user.role !== 'admin') {
        return res.status(403).json({ message: 'Admin access required' });
    }
    next();
};

// Helper function to convert file to base64
const fileToBase64 = (filePath) => {
    try {
        const fileBuffer = fs.readFileSync(filePath);
        return fileBuffer.toString('base64');
    } catch (error) {
        console.error('Error converting file to base64:', error);
        return null;
    }
};

// ROUTES

// User Registration
app.post('/api/users/register', async (req, res) => {
    try {
        const { firstname, lastname, email, password } = req.body;
        
        // Check if user already exists
        const [existingUser] = await db.execute(
            'SELECT id FROM users WHERE email = ?',
            [email]
        );
        
        if (existingUser.length > 0) {
            return res.status(400).json({ message: 'User already exists with this email' });
        }
        
        // Hash password
        const hashedPassword = await bcrypt.hash(password, 10);
        
        // Insert user
        const [result] = await db.execute(
            'INSERT INTO users (firstname, lastname, email, password) VALUES (?, ?, ?, ?)',
            [firstname, lastname, email, hashedPassword]
        );
        
        res.status(201).json({
            message: 'User registered successfully',
            userId: result.insertId
        });
    } catch (error) {
        console.error('User registration error:', error);
        res.status(500).json({ message: 'Internal server error' });
    }
});

// User Login
app.post('/api/users/login', async (req, res) => {
    try {
        const { email, password } = req.body;
        
        // Find user
        const [users] = await db.execute(
            'SELECT * FROM users WHERE email = ?',
            [email]
        );
        
        if (users.length === 0) {
            return res.status(401).json({ message: 'Invalid credentials' });
        }
        
        const user = users[0];
        
        // Check password
        const isPasswordValid = await bcrypt.compare(password, user.password);
        if (!isPasswordValid) {
            return res.status(401).json({ message: 'Invalid credentials' });
        }
        
        // Generate JWT token
        const token = jwt.sign(
            { id: user.id, email: user.email, role: user.role },
            JWT_SECRET,
            { expiresIn: '7d' }
        );
        
        res.json({
            message: 'Login successful',
            token,
            user: {
                id: user.id,
                firstname: user.firstname,
                lastname: user.lastname,
                email: user.email,
                role: user.role
            }
        });
    } catch (error) {
        console.error('User login error:', error);
        res.status(500).json({ message: 'Internal server error' });
    }
});

// Admin Registration
app.post('/api/admins/register', async (req, res) => {
    try {
        const { firstname, lastname, email, password } = req.body;
        
        // Check if admin already exists
        const [existingAdmin] = await db.execute(
            'SELECT id FROM admins WHERE email = ?',
            [email]
        );
        
        if (existingAdmin.length > 0) {
            return res.status(400).json({ message: 'Admin already exists with this email' });
        }
        
        // Hash password
        const hashedPassword = await bcrypt.hash(password, 10);
        
        // Insert admin
        const [result] = await db.execute(
            'INSERT INTO admins (firstname, lastname, email, password) VALUES (?, ?, ?, ?)',
            [firstname, lastname, email, hashedPassword]
        );
        
        res.status(201).json({
            message: 'Admin registered successfully',
            adminId: result.insertId
        });
    } catch (error) {
        console.error('Admin registration error:', error);
        res.status(500).json({ message: 'Internal server error' });
    }
});

// Admin Login
app.post('/api/admins/login', async (req, res) => {
    try {
        const { email, password } = req.body;
        
        // Find admin
        const [admins] = await db.execute(
            'SELECT * FROM admins WHERE email = ?',
            [email]
        );
        
        if (admins.length === 0) {
            return res.status(401).json({ message: 'Invalid credentials' });
        }
        
        const admin = admins[0];
        
        // Check password
        const isPasswordValid = await bcrypt.compare(password, admin.password);
        if (!isPasswordValid) {
            return res.status(401).json({ message: 'Invalid credentials' });
        }
        
        // Generate JWT token
        const token = jwt.sign(
            { id: admin.id, email: admin.email, role: admin.role },
            JWT_SECRET,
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
        console.error('Admin login error:', error);
        res.status(500).json({ message: 'Internal server error' });
    }
});

// Submit Credentials (Users only)
app.post('/api/submissions', verifyToken, upload.single('credentials'), async (req, res) => {
    try {
        if (req.user.role !== 'user') {
            return res.status(403).json({ message: 'Only users can submit credentials' });
        }
        
        const { name, phone, email, school_attended, image_base64 } = req.body;
        
        if (!req.file) {
            return res.status(400).json({ message: 'PDF credentials file is required' });
        }
        
        // Convert PDF to base64 and store file path
        const pdfBase64 = fileToBase64(req.file.path);
        
        // Insert submission
        const [result] = await db.execute(
            `INSERT INTO submissions 
            (user_id, name, phone, email, school_attended, image_base64, credentials_pdf_path) 
            VALUES (?, ?, ?, ?, ?, ?, ?)`,
            [req.user.id, name, phone, email, school_attended, image_base64, req.file.path]
        );
        
        res.status(201).json({
            message: 'Submission created successfully',
            submissionId: result.insertId
        });
    } catch (error) {
        console.error('Submission error:', error);
        if (error.message === 'File too large') {
            return res.status(400).json({ message: 'File size too large. Maximum 5MB allowed.' });
        }
        res.status(500).json({ message: 'Internal server error' });
    }
});

// Get user's submissions
app.get('/api/users/submissions', verifyToken, async (req, res) => {
    try {
        if (req.user.role !== 'user') {
            return res.status(403).json({ message: 'Only users can view their submissions' });
        }
        
        const [submissions] = await db.execute(
            `SELECT id, name, phone, email, school_attended, status, admin_comment, 
             created_at, updated_at, reviewed_at
             FROM submissions WHERE user_id = ? ORDER BY created_at DESC`,
            [req.user.id]
        );
        
        res.json({ submissions });
    } catch (error) {
        console.error('Get submissions error:', error);
        res.status(500).json({ message: 'Internal server error' });
    }
});

// Update submission (Users only - for rejected submissions)
app.put('/api/submissions/:id', verifyToken, upload.single('credentials'), async (req, res) => {
    try {
        if (req.user.role !== 'user') {
            return res.status(403).json({ message: 'Only users can update submissions' });
        }
        
        const { id } = req.params;
        const { name, phone, email, school_attended, image_base64 } = req.body;
        
        // Check if submission exists and belongs to user
        const [submissions] = await db.execute(
            'SELECT * FROM submissions WHERE id = ? AND user_id = ?',
            [id, req.user.id]
        );
        
        if (submissions.length === 0) {
            return res.status(404).json({ message: 'Submission not found' });
        }
        
        const submission = submissions[0];
        
        // Only allow updates for rejected submissions
        if (submission.status !== 'rejected') {
            return res.status(400).json({ message: 'Can only update rejected submissions' });
        }
        
        let updateQuery = `UPDATE submissions SET 
                          name = ?, phone = ?, email = ?, school_attended = ?, 
                          image_base64 = ?, status = 'pending', admin_comment = NULL, 
                          reviewed_by = NULL, reviewed_at = NULL, updated_at = CURRENT_TIMESTAMP
                          WHERE id = ? AND user_id = ?`;
        let updateParams = [name, phone, email, school_attended, image_base64, id, req.user.id];
        
        // If new PDF file is uploaded
        if (req.file) {
            // Delete old PDF file
            if (fs.existsSync(submission.credentials_pdf_path)) {
                fs.unlinkSync(submission.credentials_pdf_path);
            }
            
            updateQuery = `UPDATE submissions SET 
                          name = ?, phone = ?, email = ?, school_attended = ?, 
                          image_base64 = ?, credentials_pdf_path = ?, status = 'pending', 
                          admin_comment = NULL, reviewed_by = NULL, reviewed_at = NULL, 
                          updated_at = CURRENT_TIMESTAMP
                          WHERE id = ? AND user_id = ?`;
            updateParams = [name, phone, email, school_attended, image_base64, req.file.path, id, req.user.id];
        }
        
        await db.execute(updateQuery, updateParams);
        
        res.json({ message: 'Submission updated successfully' });
    } catch (error) {
        console.error('Update submission error:', error);
        if (error.message === 'File too large') {
            return res.status(400).json({ message: 'File size too large. Maximum 5MB allowed.' });
        }
        res.status(500).json({ message: 'Internal server error' });
    }
});

// Get all submissions (Admin only)
app.get('/api/admin/submissions', verifyToken, verifyAdmin, async (req, res) => {
    try {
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
        console.error('Get admin submissions error:', error);
        res.status(500).json({ message: 'Internal server error' });
    }
});

// Approve/Reject submission (Admin only)
app.put('/api/admin/submissions/:id', verifyToken, verifyAdmin, async (req, res) => {
    try {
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
        console.error('Review submission error:', error);
        res.status(500).json({ message: 'Internal server error' });
    }
});

// Download PDF (Admin only)
app.get('/api/admin/submissions/:id/pdf', verifyToken, verifyAdmin, async (req, res) => {
    try {
        const { id } = req.params;
        
        const [submissions] = await db.execute(
            'SELECT credentials_pdf_path, name FROM submissions WHERE id = ?',
            [id]
        );
        
        if (submissions.length === 0) {
            return res.status(404).json({ message: 'Submission not found' });
        }
        
        const submission = submissions[0];
        const filePath = submission.credentials_pdf_path;
        
        if (!fs.existsSync(filePath)) {
            return res.status(404).json({ message: 'PDF file not found' });
        }
        
        res.download(filePath, `${submission.name}_credentials.pdf`);
    } catch (error) {
        console.error('Download PDF error:', error);
        res.status(500).json({ message: 'Internal server error' });
    }
});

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

// Start server
connectDB().then(() => {
    app.listen(PORT, () => {
        console.log(`Server running on port ${PORT}`);
    });
});