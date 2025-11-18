const mongoose = require('mongoose'); // Import Mongoose

// Async function to connect to MongoDB
async function connectDB() {
  const uri = process.env.MONGO_URI; // Read MongoDB URI from .env file

  // If MONGO_URI is not defined, stop the app immediately
  if (!uri) throw new Error('MONGO_URI missing in .env');

  // Enforce strict query filtering (ignores fields not defined in schema)
  mongoose.set('strictQuery', true);

  // Connect to MongoDB with dbName = "Skeleton"
  // mongoose.connect returns a promise, so we await it
  await mongoose.connect(uri, { dbName: 'Skeleton' });

  console.log('✅ MongoDB connected'); // Log success
}

// Export function so it can be used in server.js
module.exports = connectDB;