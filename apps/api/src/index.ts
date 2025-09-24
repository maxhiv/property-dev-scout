import 'dotenv/config';
import Fastify from 'fastify';
import cors from '@fastify/cors';
import rateLimit from '@fastify/rate-limit';
import { parcelsRoutes } from './routes/parcels.js';

const app = Fastify({ logger: true });

await app.register(cors, { origin: true });
await app.register(rateLimit, { max: 100, timeWindow: '1 minute' });

await app.register(async (instance) => {
  await parcelsRoutes(instance);
}, { prefix: '/api' });

const PORT = Number(process.env.PORT || 3000);
app.listen({ port: PORT, host: '0.0.0.0' }).catch(err => {
  app.log.error(err);
  process.exit(1);
});
