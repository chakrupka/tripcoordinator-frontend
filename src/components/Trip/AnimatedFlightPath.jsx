import { useEffect } from 'react';
import { useMap } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet-ant-path';

const AnimatedFlightPath = ({ from, to, color, highlighted }) => {
  const map = useMap();

  useEffect(() => {
    const straightLineCoords = [from, to];

    const flightPath = L.polyline.antPath(straightLineCoords, {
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
  }, [from, to, color, highlighted, map]);

  return null;
};

export default AnimatedFlightPath;
