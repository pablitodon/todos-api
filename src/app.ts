import express from 'express';
import { env } from '@/config/env.config';
import { HttpError } from '@/lib/http-error.utils';

export const app = express();

app.use(express.json());

app.get('/health', (_req, res) => res.json({ status: 'OK' }));




app.use((err: Error, _req: express.Request, res: express.Response, _next: express.NextFunction) => {
  if (err instanceof HttpError) {
    return res.status(err.status).json({ message: err.message });
  }

  if (env.NODE_ENV !== 'production') {
    console.error(err);
  }

  return res.status(500).json({ message: 'Internal server error' });
});
