const mongoose = require('mongoose');

let mongodInstance = null;

const connectDB = async () => {
  try {
    let uri = process.env.MONGODB_URI;

    // Use memory server if specified or if no valid Atlas URI provided in local development
    if (!uri || uri === 'memory' || uri.includes('<username>') || uri.includes('<password>')) {
      console.log('⚡ Initializing in-memory MongoDB instance for development...');
      try {
        const { MongoMemoryServer } = require('mongodb-memory-server');
        mongodInstance = await MongoMemoryServer.create();
        uri = mongodInstance.getUri();
        console.log(`📦 In-memory MongoDB running at: ${uri}`);
      } catch (err) {
        console.warn('⚠️ Could not start mongodb-memory-server, attempting fallback connection:', err.message);
        uri = 'mongodb://127.0.0.1:27017/portfolio';
      }
    }

    const conn = await mongoose.connect(uri, {
      serverSelectionTimeoutMS: 8000,
    });

    console.log(`✅ MongoDB Connected: ${conn.connection.host}`);
    return conn;
  } catch (error) {
    console.error(`❌ MongoDB Connection Error: ${error.message}`);
    // In dev, let server start with warning so healthcheck still works
    if (process.env.NODE_ENV !== 'production') {
      console.warn('⚠️ Server running without live DB connection. Some routes may fail until DB is connected.');
    } else {
      process.exit(1);
    }
  }
};

const disconnectDB = async () => {
  await mongoose.disconnect();
  if (mongodInstance) {
    await mongodInstance.stop();
  }
};

module.exports = { connectDB, disconnectDB };
