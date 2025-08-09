import express from 'express';
import bcrypt from 'bcrypt';
import { getDB } from '../config/db.js';
import { verifyToken } from '../middleware/auth.js';
import { upload } from '../middleware/uploads.js';
import { fileToBase64 } from '../utils/file.js';
import fs from 'fs';
import sendMail from '../helpers/SendMail.js';
import jwt from 'jsonwebtoken'; // Moved import here to avoid circular dependency issues
const router = express.Router();

const jwtSecretKey = 'your_jwt_secret_key_2024'; // Use a secure key in production

// User Registration
router.post('/register', async (req, res) => {
    try {
        const db = getDB();
        const { firstname, lastname, email, password } = req.body;
        const [existingUser] = await db.execute('SELECT id FROM users WHERE email = ?', [email]);
        if (existingUser.length > 0) return res.status(400).json({ message: 'User already exists with this email' });
        const hashedPassword = await bcrypt.hash(password, 10);
        const [result] = await db.execute(
            'INSERT INTO users (firstname, lastname, email, password) VALUES (?, ?, ?, ?)',
            [firstname, lastname, email, hashedPassword]
        );
        res.status(201).json({ message: 'User registered successfully', userId: result.insertId });
    } catch (error) {
        res.status(500).json({ message: 'Internal server error' });
    }
});

// User Login
router.post('/login', async (req, res) => {
    try {
        const db = getDB();
        const { email, password } = req.body;
        const [users] = await db.execute('SELECT * FROM users WHERE email = ?', [email]);
        if (users.length === 0) return res.status(401).json({ message: 'Invalid credentials' });
        const user = users[0];
        const isPasswordValid = await bcrypt.compare(password, user.password);
        if (!isPasswordValid) return res.status(401).json({ message: 'Invalid credentials' });
        const jwt = (await import('jsonwebtoken')).default;
        const token = jwt.sign(
            { id: user.id, email: user.email, role: user.role },
            jwtSecretKey,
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
        res.status(500).json({ message: 'Internal server error' });
    }
});

router.post('/change-password', async (req, res) => {
    try {
        const db = getDB();
        const { userId, oldPassword, newPassword } = req.body;
        const [users] = await db.execute('SELECT * FROM users WHERE id = ?', [userId]);
        
        if (users.length === 0) return res.status(404).json({ message: 'User not found' });
        
        const user = users[0];
        const isPasswordValid = await bcrypt.compare(oldPassword, user.password);
        if (!isPasswordValid) return res.status(401).json({ message: 'Invalid old password' });
        
        const hashedPassword = await bcrypt.hash(newPassword, 10);
        await db.execute('UPDATE users SET password = ? WHERE id = ?', [hashedPassword, userId]);
        
        res.json({ message: 'Password changed successfully' });
    } catch (error) {
        res.status(500).json({ message: 'Internal server error' });
    }
});

// Forgot Password
 
router.post('/forgot-password', async (req, res) => {
    try {
        console.log('Forgot password request received:', req.body);
        
        // Check if JWT_SECRET exists
        if (!process.env.JWT_SECRET_KEY) {
            console.error('JWT_SECRET is not defined in environment variables');
            return res.status(500).json({ message: 'Server configuration error' });
        }

        const db = getDB();
        const { email } = req.body;

        // Validate email input
        if (!email) {
            return res.status(400).json({ message: 'Email is required' });
        }

        console.log('Searching for user with email:', email);
        
        const [users] = await db.execute('SELECT * FROM users WHERE email = ?', [email]);
        
        if (users.length === 0) {
            console.log('User not found with email:', email);
            return res.status(404).json({ message: 'User not found' });
        }
        
        const user = users[0];
        console.log('User found:', user.id);
        
        // Generate reset token
        const resetToken = jwt.sign({ id: user.id }, process.env.JWT_SECRET_KEY, { expiresIn: '1h' });
        const resetLink = `http://localhost:3001/reset-password?token=${resetToken}`;
        
        console.log('Attempting to send email to:', email);
        
        // Send email
        const emailResult = await sendMail({
            to: email,
            subject: 'Password Reset Request',
            text: `You requested a password reset. Click the link to reset your password: ${resetLink}`
        });

        if (!emailResult.success) {
            console.error('Failed to send email:', emailResult.error);
            return res.status(500).json({ message: 'Failed to send reset email' });
        }

        console.log('Email sent successfully');
        res.json({ message: 'Password reset link sent to your email' });
        
    } catch (error) {
        console.error('Forgot password error:', error);
        res.status(500).json({ 
            message: 'Internal server error',
            error: process.env.NODE_ENV === 'development' ? error.message : undefined
        });
    }
});
 

// Reset Password
// Reset Password
router.post('/reset-password', async (req, res) => {
    try {
        console.log('Password reset request received:', req.body);
        
        const db = getDB();
        const { token, newPassword } = req.body;
        
        // Validate input
        if (!token || !newPassword) {
            return res.status(400).json({ message: 'Token and new password are required' });
        }
        
        // Verify token and get user ID
        const decoded = jwt.verify(token, process.env.JWT_SECRET_KEY);
        console.log('Token verified for user ID:', decoded.id);
        
        // Get user details to send confirmation email
        const [users] = await db.execute('SELECT * FROM users WHERE id = ?', [decoded.id]);
        
        if (users.length === 0) {
            return res.status(404).json({ message: 'User not found' });
        }
        
        const user = users[0];
        console.log('User found for password reset:', user.email);
        
        // Hash new password
        const hashedPassword = await bcrypt.hash(newPassword, 10);
        
        // Update password in database
        await db.execute('UPDATE users SET password = ? WHERE id = ?', [hashedPassword, decoded.id]);
        console.log('Password updated successfully for user:', user.email);
        
        // Send confirmation email
        const emailResult = await sendMail({
            to: user.email,
            subject: 'Password Reset Successful',
            text: `Your password has been successfully reset. If you did not make this change, please contact support immediately.`
        });
        
        if (!emailResult.success) {
            console.error('Failed to send confirmation email:', emailResult.error);
            // Don't fail the request if email fails, but log the error
            console.log('Password was reset but confirmation email failed to send');
        } else {
            console.log('Password reset confirmation email sent successfully');
        }
        
        res.json({ 
            message: 'Password reset successfully',
            emailSent: emailResult.success 
        });
        
    } catch (error) {
        console.error('Reset password error:', error);
        
        // Handle JWT verification errors specifically
        if (error.name === 'JsonWebTokenError') {
            return res.status(400).json({ message: 'Invalid or expired token' });
        }
        if (error.name === 'TokenExpiredError') {
            return res.status(400).json({ message: 'Reset token has expired' });
        }
        
        res.status(500).json({ 
            message: 'Internal server error',
            error: process.env.NODE_ENV === 'development' ? error.message : undefined
        });
    }
});

// Get User Profile
router.get('/profile', verifyToken, async (req, res) => {  
    try {
        const db = getDB(); // Added missing db initialization
        const [users] = await db.execute('SELECT id, firstname, lastname, email, role FROM users WHERE id = ?', [req.user.id]);
        if (users.length === 0) return res.status(404).json({ message: 'User not found' });
        const user = users[0];
        res.json({ user });
    } catch (error) {
        console.error('Get user profile error:', error);
        res.status(500).json({ message: 'Internal server error' });
    }
});

// Update User Profile
router.put('/profile', verifyToken, async (req, res) => {
    try {
        const db = getDB(); // Added missing db initialization
        const { firstname, lastname, email } = req.body;
        const [users] = await db.execute('SELECT id FROM users WHERE id = ?', [req.user.id]);
        if (users.length === 0) return res.status(404).json({ message: 'User not found' });
        const [existingUsers] = await db.execute('SELECT id FROM users WHERE email = ? AND id != ?', [email, req.user.id]);
        if (existingUsers.length > 0) return res.status(400).json({ message: 'Email already in use' });
        await db.execute(
            'UPDATE users SET firstname = ?, lastname = ?, email = ? WHERE id = ?',
            [firstname, lastname, email, req.user.id]
        );
        res.json({ message: 'Profile updated successfully' });  
    } catch (error) {
        console.error('Update user profile error:', error);
        res.status(500).json({ message: 'Internal server error' });
    }
});

 


// Submit Credentials - FIXED: Removed /api prefix
router.post('/submissions', verifyToken, upload.single('credentials'), async (req, res) => {
    try {
        const db = getDB(); // Added missing db initialization
        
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

// Get user's submissions - FIXED: Removed /api/users prefix
router.get('/submissions', verifyToken, async (req, res) => {
    try {
        const db = getDB(); // Added missing db initialization
        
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

// Update submission (Users only - for rejected submissions) - FIXED: Removed /api prefix
router.put('/submissions/:id', verifyToken, upload.single('credentials'), async (req, res) => {
    try {
        const db = getDB(); // Added missing db initialization
        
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

export default router;