import app from './app';
import { config } from './config';
import { prisma } from './config/database';

const PORT = config.port || 3000;

const start = async () => {
  await prisma.$connect();
  console.log('🗄️  Database connected');

  const server = app.listen(PORT, () => {
    console.log(`🚀 Server running on http://localhost:${PORT}`);
  });

  const shutdown = async () => {
    console.log('\nShutting down gracefully...');
    server.close(async () => {
      await prisma.$disconnect();
      console.log('Database disconnected');
      process.exit(0);
    });

    setTimeout(() => {
      console.error('Forced shutdown after timeout');
      process.exit(1);
    }, 10000);
  };

  process.on('SIGTERM', shutdown);
  process.on('SIGINT', shutdown);
};

start().catch((error) => {
  console.error('Failed to start server:', error);
  prisma.$disconnect();
  process.exit(1);
});
