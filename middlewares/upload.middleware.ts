import multer from 'multer';
import path from 'path';
import fs from 'fs';

// Function to ensure the uploads directory exists
const ensureUploadsDirectory = () => {
  const uploadsDirectory = path.join(__dirname, '../uploads');
  if (!fs.existsSync(uploadsDirectory)) {
    fs.mkdirSync(uploadsDirectory);
  }
};

// Ensure uploads directory exists
ensureUploadsDirectory();

// Multer storage configuration
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, 'uploads/'); // Uploads will be stored in the 'uploads' directory
  },
  filename: (req, file, cb) => {
    const ext = path.extname(file.originalname);
    cb(null, Date.now() + ext); // Unique filename with timestamp
  },
});

// Multer upload instance
export const upload = multer({ 
  storage: storage,
  fileFilter: (req, file, cb) => {
    if (file.mimetype.startsWith('image/')) {
      cb(null, true);
    } else {
      cb(null, false);
    }
  }
});
