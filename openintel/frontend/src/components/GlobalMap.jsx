import { useEffect, useRef } from 'react';
import maplibregl from 'maplibre-gl';
import 'maplibre-gl/dist/maplibre-gl.css';
import { darkMapStyle, toGeoJSON } from '../utils/mapStyles';
import { conflicts } from '../data/conflicts';
import { bases } from '../data/bases';
import { nuclearSites } from '../data/nuclear';
import { hotspots } from '../data/hotspots';

export default function GlobalMap({ activeLayers, mapMode }) {
  const containerRef = useRef(null);
  const mapRef = useRef(null);
  const layersAddedRef = useRef(false);

  useEffect(() => {
    if (mapRef.current) return;

    const map = new maplibregl.Map({
      container: containerRef.current,
      style: darkMapStyle,
      center: [0, 20],
      zoom: 1.5,
      attributionControl: false,
      maxZoom: 18,
      minZoom: 1,
    });

    map.addControl(new maplibregl.NavigationControl({ showCompass: false }), 'top-right');
    map.addControl(new maplibregl.AttributionControl({ compact: true }), 'bottom-right');

    map.on('load', () => {
      // === SOURCES ===
      map.addSource('conflicts-src', { type: 'geojson', data: toGeoJSON(conflicts, 'CONFLICT') });
      map.addSource('bases-src', { type: 'geojson', data: toGeoJSON(bases, 'BASE') });
      map.addSource('nuclear-src', { type: 'geojson', data: toGeoJSON(nuclearSites, 'NUCLEAR') });
      map.addSource('hotspots-src', { type: 'geojson', data: toGeoJSON(hotspots, 'HOTSPOT') });

      // === CONFLICT GLOW ===
      map.addLayer({
        id: 'conflicts-glow',
        type: 'circle',
        source: 'conflicts-src',
        paint: {
          'circle-radius': 25,
          'circle-color': '#ff3c3c',
          'circle-opacity': 0.12,
          'circle-blur': 1,
        },
      });

      // === CONFLICTS ===
      map.addLayer({
        id: 'conflicts-layer',
        type: 'circle',
        source: 'conflicts-src',
        paint: {
          'circle-radius': ['match', ['get', 'severity'], 'high', 9, 'elevated', 7, 5],
          'circle-color': ['match', ['get', 'severity'], 'high', '#ff3c3c', 'elevated', '#ff8c00', '#ffd000'],
          'circle-stroke-width': 2,
          'circle-stroke-color': ['match', ['get', 'severity'], 'high', '#ff6b6b', 'elevated', '#ffb347', '#ffe066'],
          'circle-opacity': 0.9,
        },
      });

      // === HOTSPOTS GLOW ===
      map.addLayer({
        id: 'hotspots-glow',
        type: 'circle',
        source: 'hotspots-src',
        paint: {
          'circle-radius': 20,
          'circle-color': '#ff8c00',
          'circle-opacity': 0.1,
          'circle-blur': 1,
        },
      });

      // === HOTSPOTS ===
      map.addLayer({
        id: 'hotspots-layer',
        type: 'circle',
        source: 'hotspots-src',
        paint: {
          'circle-radius': ['match', ['get', 'severity'], 'high', 8, 'elevated', 6, 5],
          'circle-color': ['match', ['get', 'severity'], 'high', '#ff8c00', 'elevated', '#ffa94d', '#ffd000'],
          'circle-stroke-width': 2,
          'circle-stroke-color': '#ffb347',
          'circle-opacity': 0.85,
        },
      });

      // === BASES ===
      map.addLayer({
        id: 'bases-layer',
        type: 'circle',
        source: 'bases-src',
        paint: {
          'circle-radius': 6,
          'circle-color': '#3b82f6',
          'circle-stroke-width': 2,
          'circle-stroke-color': '#60a5fa',
          'circle-opacity': 0.85,
        },
      });

      // === NUCLEAR ===
      map.addLayer({
        id: 'nuclear-layer',
        type: 'circle',
        source: 'nuclear-src',
        paint: {
          'circle-radius': 7,
          'circle-color': '#a855f7',
          'circle-stroke-width': 2,
          'circle-stroke-color': '#c084fc',
          'circle-opacity': 0.85,
        },
      });

      layersAddedRef.current = true;

      // === CLICK POPUPS ===
      const clickableLayers = ['conflicts-layer', 'hotspots-layer', 'bases-layer', 'nuclear-layer'];
      clickableLayers.forEach((layerId) => {
        map.on('click', layerId, (e) => {
          const props = e.features[0].properties;
          const popupHTML = `
            <div class="popup-content">
              <h3>${props.name || 'Unknown'}</h3>
              <p class="popup-type">${props.layerType}</p>
              <p>${props.description || ''}</p>
              ${props.lastUpdated ? `<span class="popup-time">Updated: ${props.lastUpdated}</span>` : ''}
              ${props.country ? `<span class="popup-time">${props.country}</span>` : ''}
              ${props.operator ? `<span class="popup-time"> · ${props.operator}</span>` : ''}
            </div>
          `;
          new maplibregl.Popup({ closeButton: true, maxWidth: '280px' })
            .setLngLat(e.lngLat)
            .setHTML(popupHTML)
            .addTo(map);
        });
        map.on('mouseenter', layerId, () => { map.getCanvas().style.cursor = 'pointer'; });
        map.on('mouseleave', layerId, () => { map.getCanvas().style.cursor = ''; });
      });
    });

    mapRef.current = map;
    return () => { map.remove(); mapRef.current = null; };
  }, []);

  // Toggle layer visibility based on activeLayers
  useEffect(() => {
    const map = mapRef.current;
    if (!map || !layersAddedRef.current) return;

    const mapping = {
      conflicts: ['conflicts-layer', 'conflicts-glow'],
      bases: ['bases-layer'],
      nuclear: ['nuclear-layer'],
      hotspots: ['hotspots-layer', 'hotspots-glow'],
    };

    Object.entries(mapping).forEach(([key, layers]) => {
      const vis = activeLayers.has(key) ? 'visible' : 'none';
      layers.forEach((l) => {
        if (map.getLayer(l)) map.setLayoutProperty(l, 'visibility', vis);
      });
    });
  }, [activeLayers]);

  // 2D / 3D toggle
  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;
    map.easeTo({ pitch: mapMode === '3D' ? 50 : 0, duration: 600 });
  }, [mapMode]);

  return <div ref={containerRef} className="global-map" />;
}
