require('dotenv').config();
const app = require('./src/app');
const { connectDB } = require('./src/config/db');
const { populateData } = require('./src/seed/seed');
const Project = require('./src/models/Project');

const PORT = process.env.PORT || 5000;

const startServer = async () => {
  try {
    await connectDB();

    // Auto-seed if database is empty in development mode
    const count = await Project.countDocuments();
    if (count === 0 && process.env.NODE_ENV !== 'production') {
      console.log('💡 No projects found in database. Running initial seed...');
      await populateData();
    }

    const server = app.listen(PORT, () => {
      console.log(`🚀 Portfolio API server running in ${process.env.NODE_ENV || 'development'} mode on port ${PORT}`);
      console.log(`📡 Health Check URL: http://localhost:${PORT}/api/health`);
    });

    const shutdown = async (signal) => {
      console.log(`🛑 ${signal} received. Shutting down gracefully...`);
      server.close(() => {
        console.log('💤 HTTP server closed.');
        process.exit(0);
      });
    };

    process.on('SIGTERM', () => shutdown('SIGTERM'));
    process.on('SIGINT', () => shutdown('SIGINT'));
  } catch (error) {
    console.error('❌ Failed to start server:', error);
    process.exit(1);
  }
};

startServer();
