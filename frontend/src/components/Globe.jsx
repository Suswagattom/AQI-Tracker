import { useEffect, useRef, useCallback } from 'react';
import maplibregl from 'maplibre-gl';
import 'maplibre-gl/dist/maplibre-gl.css';
import { MAP_STYLE_DARK, MAP_STYLE_LIGHT, INITIAL_CENTER, INITIAL_ZOOM, FLY_TO_OPTIONS } from '../utils/constants';
import { getCountryChoroplethColor } from '../utils/aqiHelpers';

export default function Globe({ selectedCity, onMapReady, theme, showOverlay, onCitySelect }) {
  const containerRef = useRef(null);
  const mapRef = useRef(null);
  const markerRef = useRef(null);
  const capitalsRef = useRef({});

  // Fetch capitals mapping once
  useEffect(() => {
    fetch('/country_capitals.json')
      .then(r => r.json())
      .then(data => { capitalsRef.current = data; })
      .catch(console.error);
  }, []);

  // Initialize Map
  useEffect(() => {
    if (!containerRef.current || mapRef.current) return;

    const initialStyle = theme === 'light' ? MAP_STYLE_LIGHT : MAP_STYLE_DARK;

    const map = new maplibregl.Map({
      container: containerRef.current,
      style: initialStyle,
      center: INITIAL_CENTER,
      zoom: INITIAL_ZOOM,
      pitch: 0,
      bearing: 0,
      projection: { type: 'globe' }
    });

    const setupGlobe = () => {
      // Force globe projection again just in case the style tries to override it
      map.setProjection({ type: 'globe' });

      // Load AQI Data and build expression
      fetch('/countries_aqi.json')
        .then(res => res.json())
        .then(data => {
          const matchExpression = ['match', ['get', 'iso_a3']];
          for (const [iso, aqi] of Object.entries(data)) {
            matchExpression.push(iso);
            matchExpression.push(getCountryChoroplethColor(aqi));
          }
          matchExpression.push('rgba(50, 50, 70, 0.3)'); // Default color

          if (!map.getSource('countries')) {
            map.addSource('countries', {
              type: 'geojson',
              data: '/countries.geojson',
              generateId: true
            });
          }

          if (!map.getLayer('countries-fill')) {
            // We append the layer without a beforeId so it doesn't fail if 'waterway' is missing.
            map.addLayer({
              id: 'countries-fill',
              type: 'fill',
              source: 'countries',
              maxzoom: 5, // Auto-hide when zooming into city view
              layout: {
                visibility: showOverlay ? 'visible' : 'none'
              },
              paint: {
                'fill-color': matchExpression,
                'fill-opacity': 0.8,
                'fill-outline-color': 'rgba(255, 255, 255, 0.2)'
              }
            });
          }
        })
        .catch(console.error);
    };

    map.on('style.load', () => {
      setupGlobe();
      if (onMapReady) onMapReady(map);
    });

    // Handle Country Clicks
    map.on('click', 'countries-fill', (e) => {
      if (!onCitySelect || !e.features.length) return;
      const iso = e.features[0].properties.iso_a3;
      const capital = capitalsRef.current[iso];
      if (capital) {
        onCitySelect(capital);
      }
    });

    // Change cursor
    map.on('mouseenter', 'countries-fill', () => { map.getCanvas().style.cursor = 'pointer'; });
    map.on('mouseleave', 'countries-fill', () => { map.getCanvas().style.cursor = ''; });

    mapRef.current = map;

    return () => {
      if (markerRef.current) markerRef.current.remove();
      map.remove();
      mapRef.current = null;
    };
  }, []); // Run once

  // React to theme changes
  useEffect(() => {
    if (!mapRef.current) return;
    const map = mapRef.current;
    const newStyle = theme === 'light' ? MAP_STYLE_LIGHT : MAP_STYLE_DARK;
    
    // Changing style completely replaces layers, so we have to re-add them
    map.setStyle(newStyle);
    // The 'style.load' event inside the initial useEffect won't run again for setupGlobe
    // So we add a one-time listener for this style change
    map.once('style.load', () => {
      map.setProjection({ type: 'globe' });

      fetch('/countries_aqi.json').then(r => r.json()).then(data => {
        const matchExpression = ['match', ['get', 'iso_a3']];
        for (const [iso, aqi] of Object.entries(data)) {
          matchExpression.push(iso);
          matchExpression.push(getCountryChoroplethColor(aqi));
        }
        matchExpression.push('rgba(50, 50, 70, 0.3)');

        if (!map.getSource('countries')) {
          map.addSource('countries', {
            type: 'geojson',
            data: '/countries.geojson',
            generateId: true
          });
        }

        if (!map.getLayer('countries-fill')) {
          map.addLayer({
            id: 'countries-fill',
            type: 'fill',
            source: 'countries',
            maxzoom: 5,
            layout: { visibility: showOverlay ? 'visible' : 'none' },
            paint: {
              'fill-color': matchExpression,
              'fill-opacity': 0.8,
              'fill-outline-color': 'rgba(255, 255, 255, 0.2)'
            }
          });
        }
      });
    });
  }, [theme]);

  // React to overlay toggle
  useEffect(() => {
    if (!mapRef.current) return;
    const map = mapRef.current;
    if (map.getLayer('countries-fill')) {
      map.setLayoutProperty('countries-fill', 'visibility', showOverlay ? 'visible' : 'none');
    }
  }, [showOverlay]);

  // Fly to selected city
  useEffect(() => {
    if (!selectedCity || !mapRef.current) return;
    const map = mapRef.current;

    map.flyTo({
      center: [selectedCity.lon, selectedCity.lat],
      ...FLY_TO_OPTIONS,
    });

    // Remove existing marker
    if (markerRef.current) markerRef.current.remove();

    // Create pulsing marker element
    const el = document.createElement('div');
    el.className = 'city-marker';
    el.innerHTML = `
      <div style="
        width: 20px; height: 20px;
        background: radial-gradient(circle, #6366f1 0%, transparent 70%);
        border-radius: 50%;
        box-shadow: 0 0 20px rgba(99,102,241,0.6), 0 0 40px rgba(99,102,241,0.3);
        animation: pulse-glow 2s ease-in-out infinite;
      "></div>
    `;

    markerRef.current = new maplibregl.Marker({ element: el })
      .setLngLat([selectedCity.lon, selectedCity.lat])
      .addTo(map);
  }, [selectedCity]);

  return (
    <div
      ref={containerRef}
      style={{ width: '100%', height: '100%', position: 'absolute', top: 0, left: 0 }}
    />
  );
}
