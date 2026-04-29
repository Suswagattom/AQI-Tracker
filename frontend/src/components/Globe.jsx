import { useEffect, useRef, useState } from 'react';
import maplibregl from 'maplibre-gl';
import 'maplibre-gl/dist/maplibre-gl.css';
import { MAP_STYLE_DARK, MAP_STYLE_LIGHT, INITIAL_CENTER, FLY_TO_OPTIONS } from '../utils/constants';
import { getCountryChoroplethColor } from '../utils/aqiHelpers';

export default function Globe({ selectedCity, onMapReady, theme, showOverlay, onCitySelect, aqiFilter }) {
  const containerRef = useRef(null);
  const mapRef = useRef(null);
  const markerRef = useRef(null);
  const capitalsRef = useRef({});
  const aqiDataRef = useRef({});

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

    const initialStyleUrl = theme === 'light' ? MAP_STYLE_LIGHT : MAP_STYLE_DARK;

    // Fetch the style JSON and inject the globe projection to FORCE it
    fetch(initialStyleUrl)
      .then(r => r.json())
      .then(style => {
        // Force the globe projection directly into the style object
        style.projection = { type: 'globe' };

        const map = new maplibregl.Map({
          container: containerRef.current,
          style: style,
          center: INITIAL_CENTER,
          zoom: 1.2, // Zoomed out enough to see the globe curve
          pitch: 0,
          bearing: 0,
          antialias: true
        });

        const setupGlobe = () => {
          // Load AQI Data and build expression
          fetch('/countries_aqi.json')
            .then(res => res.json())
            .then(data => {
              aqiDataRef.current = data;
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

              // Apply initial filter if any
              applyAqiFilter(map, aqiFilter, data);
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
      });

    return () => {
      if (markerRef.current) markerRef.current.remove();
      if (mapRef.current) mapRef.current.remove();
      mapRef.current = null;
    };
  }, []); // Run once

  const applyAqiFilter = (map, filter, data) => {
    if (!map.getLayer('countries-fill')) return;
    if (filter === 'All') {
      map.setFilter('countries-fill', null);
    } else {
      const matchingIsos = [];
      for (const [iso, aqi] of Object.entries(data)) {
         if (filter === 'Good' && aqi <= 50) matchingIsos.push(iso);
         else if (filter === 'Moderate' && aqi > 50 && aqi <= 100) matchingIsos.push(iso);
         else if (filter === 'Unhealthy' && aqi > 100 && aqi <= 200) matchingIsos.push(iso);
         else if (filter === 'Hazardous' && aqi > 200) matchingIsos.push(iso);
      }
      if (matchingIsos.length > 0) {
        map.setFilter('countries-fill', ['in', ['get', 'iso_a3'], ...matchingIsos]);
      } else {
        map.setFilter('countries-fill', ['==', ['get', 'iso_a3'], 'NONE']);
      }
    }
  };

  // React to AQI Filter changes
  useEffect(() => {
    if (!mapRef.current) return;
    applyAqiFilter(mapRef.current, aqiFilter, aqiDataRef.current);
  }, [aqiFilter]);

  // React to theme changes
  useEffect(() => {
    if (!mapRef.current) return;
    const map = mapRef.current;
    const newStyleUrl = theme === 'light' ? MAP_STYLE_LIGHT : MAP_STYLE_DARK;
    
    fetch(newStyleUrl).then(r => r.json()).then(style => {
      style.projection = { type: 'globe' };
      map.setStyle(style);
      
      map.once('style.load', () => {
        const data = aqiDataRef.current;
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
        applyAqiFilter(map, aqiFilter, data);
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
