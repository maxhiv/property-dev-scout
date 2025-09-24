import { z } from 'zod';
import { makeHttp } from '../http.js';

const http = makeHttp({ rps: 5, concurrency: 2 });

const API_HOST = 'https://example-rapidapi-host'; // replace
const API_KEY = process.env.RAPID_PROPERTY_OWNERSHIP_KEY || '';

export const OwnershipSchema = z.object({
  apn: z.string().optional(),
  address: z.string().optional(),
  owner: z.string().optional()
});
export type OwnershipRecord = z.infer<typeof OwnershipSchema>;

export async function fetchOwnershipByAddress(address: string) {
  const url = `${API_HOST}/ownership?address=${encodeURIComponent(address)}`;
  const data = await http.get<any>(url, { 'X-RapidAPI-Key': API_KEY });
  const arr = Array.isArray(data) ? data : [data];
  return arr.map((x:any) => OwnershipSchema.parse(x));
}
