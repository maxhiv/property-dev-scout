import { z } from 'zod';
import { httpGet } from './http.js';

const API_HOST = 'https://example-rapidapi-host'; // replace with actual host
const API_KEY = process.env.RAPID_PROPERTY_OWNERSHIP_KEY || '';

const bboxSchema = z.object({
  bbox: z.tuple([z.number(), z.number(), z.number(), z.number()])
});

export const propertyOwnershipClient = {
  async lookupByBBox(input: unknown) {
    const { bbox } = bboxSchema.parse(input);
    // Replace with the real endpoint for your RapidAPI provider.
    const url = `${API_HOST}/ownership?bbox=${bbox.join(',')}`;
    const data = await httpGet<any>(url, {
      'X-RapidAPI-Key': API_KEY
    });
    // TODO: parse & return normalized records
    return Array.isArray(data) ? data : [];
  }
};
