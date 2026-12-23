const cloudinary = require('cloudinary').v2;
const History = require('../models/History');
const { Queue } = require('bullmq');

// Initialize BullMQ Queue
const connection = {
  host: process.env.REDIS_HOST || 'localhost',
  port: process.env.REDIS_PORT || 6379
};
const predictQueue = new Queue('predictQueue', { connection });

// Cloudinary config is typically done once at startup in server.js but to be safe:
cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET
});

const uploadImage = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: 'No image provided' });
    }

    // Upload to Cloudinary using a buffer
    const b64 = Buffer.from(req.file.buffer).toString('base64');
    let dataURI = 'data:' + req.file.mimetype + ';base64,' + b64;
    
    const result = await cloudinary.uploader.upload(dataURI, {
      folder: 'dairysonogram'
    });

    // Create a History record (Pending)
    const historyItem = new History({
      user: req.user.id,
      imageUrl: result.secure_url,
      status: 'Pending'
    });
    await historyItem.save();

    // Add job to BullMQ queue
    await predictQueue.add('predictImage', { historyId: historyItem._id, imageUrl: result.secure_url });

    res.status(200).json({ message: 'Image uploaded and queued for prediction', historyId: historyItem._id });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Error uploading image' });
  }
};

module.exports = { uploadImage };
