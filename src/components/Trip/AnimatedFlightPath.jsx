import { useEffect } from 'react';
import { useMap } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet-ant-path';

const generateArc = (start, end, numPoints = 100, arcFactor = 1.2) => {
  const lat1 = start[0];
  const lon1 = start[1];
  const lat2 = end[0];
  const lon2 = end[1];

  const arcPoints = [];
  let i = 0;
  const midLat = (lat1 + lat2) / 2 + Math.abs(lat2 - lat1) * arcFactor;
  const midLon = (lon1 + lon2) / 2;

  while (i <= numPoints) {
    const t = i / numPoints;
    const lat = (1 - t) ** 2 * lat1 + 2 * (1 - t) * t * midLat + t ** 2 * lat2;
    const lon = (1 - t) ** 2 * lon1 + 2 * (1 - t) * t * midLon + t ** 2 * lon2;

    arcPoints.push([lat, lon]);

    i += 1;
  }

  return arcPoints;
};

const AnimatedFlightPath = ({ from, to, color, highlighted, arcFactor = 1.5 }) => {
  const map = useMap();

  useEffect(() => {
    const arcCoords = generateArc(from, to, 50, arcFactor);

    const flightPath = L.polyline.antPath(arcCoords, {
      delay: 800,
      dashArray: [10, 20],
      weight: highlighted ? 6 : 4,
      color: highlighted ? '#FFD700' : color,
      pulseColor: highlighted ? '#FFFFFF' : '#FFFFFF',
      opacity: highlighted ? 1 : 0.8,
    }).addTo(map);

    return () => {
      map.removeLayer(flightPath);
    };
  }, [from, to, color, highlighted, arcFactor, map]);

  return null;
};

export default AnimatedFlightPath;
