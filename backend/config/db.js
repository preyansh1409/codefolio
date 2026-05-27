const mongoose = require('mongoose');

const connectDB = async () => {
  try {
    // Set a short server selection timeout of 3000ms so we fail fast if cloud DB is unreachable
    console.log('Connecting to cloud MongoDB...');
    const conn = await mongoose.connect(process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/code_hub', {
      serverSelectionTimeoutMS: 3000,
    });
    console.log(`MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.error(`MongoDB Cloud Connection Error: ${error.message}`);
    console.log('🔄 Attempting connection to local MongoDB...');
    try {
      const conn = await mongoose.connect('mongodb://127.0.0.1:27017/code_hub', {
        serverSelectionTimeoutMS: 2000,
      });
      console.log(`MongoDB Connected (Local): ${conn.connection.host}`);
    } catch (localError) {
      console.error(`MongoDB Local Connection Error: ${localError.message}`);
      console.log('⚠️ Running in OFFLINE DEVELOPMENT MODE. Database queries will fall back to local mock data.');
      // Turn off command buffering globally so queries fail immediately rather than timing out after 10s
      mongoose.set('bufferCommands', false);
    }
  }
};

module.exports = connectDB;
