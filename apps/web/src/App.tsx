import React, { useEffect, useRef, useState } from 'react';
import maplibregl from 'maplibre-gl';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000';

export default function App() {
  const mapRef = useRef<maplibregl.Map | null>(null);
  const mapEl = useRef<HTMLDivElement | null>(null);
  const [info, setInfo] = useState<any>(null);

  useEffect(() => {
    if (mapRef.current || !mapEl.current) return;
    const map = new maplibregl.Map({
      container: mapEl.current,
      style: 'https://demotiles.maplibre.org/style.json',
      center: [-86.9, 30.7],
      zoom: 8
    });
    mapRef.current = map;

    map.on('load', async () => {
      map.addSource('parcels', {
        type: 'geojson',
        data: { type: 'FeatureCollection', features: [] }
      });
      map.addLayer({
        id: 'parcels-fill',
        type: 'fill',
        source: 'parcels',
        paint: { 'fill-opacity': 0.2 }
      });
      map.addLayer({
        id: 'parcels-line',
        type: 'line',
        source: 'parcels',
        paint: { 'line-width': 1.2 }
      });

      const refresh = async () => {
        const b = map.getBounds();
        const qs = new URLSearchParams({
          minX: String(b.getWest()),
          minY: String(b.getSouth()),
          maxX: String(b.getEast()),
          maxY: String(b.getNorth())
        });
        const res = await fetch(`${API_URL}/api/parcels/by-bbox?` + qs.toString());
        const fc = await res.json();
        (map.getSource('parcels') as maplibregl.GeoJSONSource).setData(fc);
      };

      map.on('moveend', refresh);
      await refresh();

      map.on('click', 'parcels-fill', async (e) => {
        const f = e.features?.[0];
        if (!f) return;
        const id = (f.properties as any).id;
        const res = await fetch(`${API_URL}/api/parcel/${id}`);
        const data = await res.json();
        setInfo(data);
      });

      map.on('mouseenter', 'parcels-fill', () => map.getCanvas().style.cursor = 'pointer');
      map.on('mouseleave', 'parcels-fill', () => map.getCanvas().style.cursor = '');
    });

    return () => map.remove();
  }, []);

  return (
    <div style={{display:'flex', height:'100vh'}}>
      <div ref={mapEl} style={{flex:1}} />
      <div style={{width: 360, borderLeft: '1px solid #ddd', padding: 12, overflow:'auto'}}>
        <h2>Parcel Details</h2>
        {info ? (
          <div>
            <div><b>APN:</b> {info.apn || '—'}</div>
            <div><b>Address:</b> {info.address_norm || '—'}</div>
            <div><b>City/State:</b> {info.city || '—'}/{info.state || '—'}</div>
            <div><b>Acreage:</b> {info.acreage || '—'}</div>
            <div><b>Zoning:</b> {info.zoning || '—'}</div>
          </div>
        ) : <div>Select a parcel</div>}
      </div>
    </div>
  );
}
