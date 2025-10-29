// Connection to MongoDB file

const mongoose = require('mongoose');
require('dotenv').config();

// Print all mongoose queries to console (helps inspect what the app writes)
mongoose.set('debug', true);

// Use Atlas URI if provided, otherwise other env var or local default
const mongoUri = process.env.MONGODBATLAS_URI || process.env.MONGO_ATLAS_URI || process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/week8crud';

async function connectDB(){
  try {
    await mongoose.connect(mongoUri, { useNewUrlParser: true, useUnifiedTopology: true });
    console.log('Connected to MongoDB at', mongoUri);
  } catch (err) {
    console.error('Failed to connect to MongoDB:', err.message);
    throw err;
  }
}

// Helper to inspect database collections and counts (for debugging/Compass verification)
async function inspectDB() {
  if (!mongoose.connection || !mongoose.connection.db) {
    throw new Error('Not connected to MongoDB. Call connectDB() first.');
  }
  const db = mongoose.connection.db;
  const collections = await db.listCollections().toArray();
  const result = [];
  for (const col of collections) {
    try {
      const count = await db.collection(col.name).countDocuments();
      result.push({ name: col.name, count });
    } catch (err) {
      result.push({ name: col.name, error: err.message });
    }
  }
  console.log('Database inspection result:', result);
  return result;
}

module.exports = { connectDB, mongoose, inspectDB };