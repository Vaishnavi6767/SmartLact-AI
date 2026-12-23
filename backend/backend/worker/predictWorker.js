const { Worker } = require('bullmq');
const History = require('../models/History');
const mongoose = require('mongoose');

const MOCK_PREDICTIONS = ['VeryLow', 'Low', 'Med', 'High'];

const connection = {
  host: process.env.REDIS_HOST || 'localhost',
  port: process.env.REDIS_PORT || 6379,
  maxRetriesPerRequest: null
};

// This function initializes the worker
const initWorker = () => {
  const predictWorker = new Worker('predictQueue', async job => {
    const { historyId, imageUrl } = job.data;
    
    console.log(`Processing prediction for history item: ${historyId}`);

    // Update status to Processing
    await History.findByIdAndUpdate(historyId, { status: 'Processing' });

    // Mock processing delay (2-4 seconds)
    await new Promise(resolve => setTimeout(resolve, 2000 + Math.random() * 2000));

    // Mock Prediction Strategy (Random for now)
    const predictionClass = MOCK_PREDICTIONS[Math.floor(Math.random() * MOCK_PREDICTIONS.length)];
    const confidenceScore = parseFloat((85 + Math.random() * 14).toFixed(2)); // realistic-looking conf limits 85-99%

    await History.findByIdAndUpdate(historyId, {
      status: 'Completed',
      prediction: predictionClass,
      confidence: confidenceScore
    });

    console.log(`Completed prediction for ${historyId}: ${predictionClass} (${confidenceScore}%)`);

  }, { connection });

  predictWorker.on('completed', job => {
    console.log(`${job.id} has completed!`);
  });

  predictWorker.on('failed', (job, err) => {
    console.log(`${job.id} has failed with ${err.message}`);
  });

  console.log('BullMQ Prediction Worker Initialized');
};

module.exports = { initWorker };
