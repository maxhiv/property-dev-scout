import 'dotenv/config';
import { Queue, Worker, QueueEvents, JobsOptions } from 'bullmq';
import IORedis from 'ioredis';
import { seedParcels } from './jobs/seedParcels.js';

const connection = new IORedis(process.env.REDIS_URL || '');

export const qSeed = new Queue('seed-parcels', { connection });
new Worker('seed-parcels', async job => {
  await seedParcels(job.data);
}, { connection, concurrency: 2 });

new QueueEvents('seed-parcels', { connection });

(async () => {
  console.log('Workers up.');
})().catch(console.error);
