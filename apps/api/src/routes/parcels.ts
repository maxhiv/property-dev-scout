import { FastifyInstance } from 'fastify';
import { z } from 'zod';
import { query } from '../db.js';

const bboxSchema = z.object({
  minX: z.number(),
  minY: z.number(),
  maxX: z.number(),
  maxY: z.number()
});

export async function parcelsRoutes(app: FastifyInstance) {
  app.get('/health', async () => ({ ok: true }));

  app.get('/parcels/by-bbox', async (req, reply) => {
    const params = bboxSchema.safeParse({
      minX: Number((req.query as any).minX),
      minY: Number((req.query as any).minY),
      maxX: Number((req.query as any).maxX),
      maxY: Number((req.query as any).maxY),
    });
    if (!params.success) {
      reply.code(400).send({ error: params.error.format() });
      return;
    }
    const { minX, minY, maxX, maxY } = params.data;
    const sql = `
      SELECT id, apn, address_norm,
             ST_AsGeoJSON(geom)::json AS geometry
      FROM parcel
      WHERE geom && ST_MakeEnvelope($1,$2,$3,$4, 4326)
      LIMIT 500;
    `;
    const { rows } = await query(sql, [minX, minY, maxX, maxY]);
    return { type: 'FeatureCollection', features: rows.map((r:any) => ({
      type: 'Feature',
      geometry: r.geometry,
      properties: { id: r.id, apn: r.apn, address: r.address_norm }
    })) };
  });

  app.get('/parcel/:id', async (req, reply) => {
    const id = (req.params as any).id;
    const sql = `
      SELECT id, apn, address_norm, city, state, zip, acreage, land_use, zoning,
             ST_AsGeoJSON(geom)::json AS geometry
      FROM parcel WHERE id = $1
    `;
    const { rows } = await query(sql, [id]);
    if (rows.length === 0) return reply.code(404).send({ error: 'Not found' });
    return rows[0];
  });
}
