import { z } from 'zod';

export const ParcelFeature = z.object({
  id: z.string().uuid(),
  apn: z.string().nullable(),
  address_norm: z.string().nullable(),
  geometry: z.any()
});
export type ParcelFeature = z.infer<typeof ParcelFeature>;
