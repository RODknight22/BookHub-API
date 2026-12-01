import 'dotenv/config';
import express from 'express';
import authRoutes from './routes/authRoutes.js';
import bookRoutes from './routes/bookRoutes.js';
import { connectDB } from './config/db.js';
import { errorHandler } from './middlewares/errorHandler.js';
import { metricsMiddleware } from './middlewares/metricsMiddleware.js';

const app = express();
const PORT = 3000;

app.use(express.json());
app.use(metricsMiddleware);

app.use('/auth', authRoutes);
app.use('/books', bookRoutes);
app.use(errorHandler);

const startServer = async (): Promise<void> => {
  await connectDB();

  app.listen(PORT, () => {
    console.log(`Servidor ejecutandose en http://localhost:${PORT}`);
  });
};

startServer().catch((error: unknown) => {
  console.error('No se pudo iniciar el servidor:', error);
  process.exit(1);
});