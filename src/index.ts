import { app as expressApp } from '@/app';
import { env } from '@/config/env.config';

expressApp.listen(env.API_PORT, () => {
  console.log(`[server]: Server is running at http://localhost:${env.API_PORT}`);
});
