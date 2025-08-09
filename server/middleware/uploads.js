// import multer from 'multer';
// import path from 'path';

// const storage = multer.diskStorage({
//     destination: (req, file, cb) => cb(null, 'uploads/'),
//     filename: (req, file, cb) => {
//         const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
//         cb(null, file.fieldname + '-' + uniqueSuffix + path.extname(file.originalname));
//     }
// });

// export const upload = multer({
//     storage,
//     limits: { fileSize: 5 * 1024 * 1024 },
//     fileFilter: (req, file, cb) => {
//         if (file.fieldname === 'credentials' && file.mimetype === 'application/pdf') {
//             cb(null, true);
//         } else if (file.fieldname === 'credentials') {
//             cb(new Error('Only PDF files are allowed for credentials'));
//         } else {
//             cb(null, true);
//         }
//     }
// });


 
import multer from 'multer';
import path from 'path';
// Multer configuration for PDF uploads
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, 'uploads/');
    },
    filename: (req, file, cb) => {
        const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
        cb(null, file.fieldname + '-' + uniqueSuffix + path.extname(file.originalname)); // ✅ Fixed: file.originalname
    }
});

export const upload = multer({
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