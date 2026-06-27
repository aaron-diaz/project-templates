import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import compression from 'compression';
import morgan from 'morgan';
import { notFound } from './middleware/notFound';
import userRoutes from "./modules/users/user.routes";
import { errorHandler } from './middleware/errorHandler';

const app = express();

app.use(helmet());
app.use(cors());
app.use(compression());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
if (process.env.NODE_ENV !== 'test') {
  app.use(morgan('dev'));
}

app.get('/health', (_req, res) => {
  res.json({ message: 'Express server running' });
});

app.use('/api/users', userRoutes);

app.use((_req, res) => {
  res.status(404).json({ message: 'Not Found!' })
});

app.use(notFound);
app.use(errorHandler);

export default app;
