const express = require('express');
const { uploadImage } = require('../controllers/uploadController');
const authMiddleware = require('../middleware/authMiddleware');
const multer = require('multer');

// Standard Multer config (in memory)
const storage = multer.memoryStorage();
const upload = multer({ storage: storage });

const router = express.Router();

router.post('/', authMiddleware, upload.single('image'), uploadImage);

module.exports = router;
