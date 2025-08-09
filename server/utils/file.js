import fs from 'fs';

export const fileToBase64 = (filePath) => {
    try {
        const fileBuffer = fs.readFileSync(filePath);
        return fileBuffer.toString('base64');
    } catch (error) {
        console.error('Error converting file to base64:', error);
        return null;
    }
};