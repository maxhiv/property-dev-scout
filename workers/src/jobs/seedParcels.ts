import { z } from 'zod';
import { propertyOwnershipClient } from '../providers/propertyOwnership.js';

const input = z.object({
  bbox: z.tuple([z.number(), z.number(), z.number(), z.number()])
});

export async function seedParcels(data: unknown) {
  const { bbox } = input.parse(data);
  // Call your RapidAPI clients here to fetch parcels / ownership by bbox
  // Insert into DB via your API (or direct db client if you wire it here).
  console.log('Seeding parcels for bbox', bbox);
  const res = await propertyOwnershipClient.lookupByBBox({ bbox });
  console.log('Fetched:', res.length, 'records (stub)');
}
