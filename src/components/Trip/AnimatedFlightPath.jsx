import { useEffect } from 'react';
import { useMap } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet-ant-path';
import 'leaflet-polylinedecorator';

const createArc = (from, to) => {
  const latlng1 = L.latLng(from);
  const latlng2 = L.latLng(to);
  const midLat = (latlng1.lat + latlng2.lat) / 2 + 5;

  return [latlng1, L.latLng(midLat, (latlng1.lng + latlng2.lng) / 2), latlng2];
};

const AnimatedFlightPath = ({ from, to }) => {
  const map = useMap();

  useEffect(() => {
    const arcCoords = createArc(from, to);

    const flightPath = L.polyline.antPath(arcCoords, {
      delay: 300,
      dashArray: [20, 30],
      weight: 6,
      color: '#00bfff',
      pulseColor: 'white',
      opacity: 0.9,
    }).addTo(map);

    const arrowDecorator = L.polylineDecorator(L.polyline(arcCoords), {
      patterns: [
        {
          offset: '50%',
          repeat: 0,
          symbol: L.Symbol.arrowHead({
            pixelSize: 25,
            polygon: false,
            pathOptions: { stroke: true, color: 'white', weight: 3 },
          }),
        },
      ],
    }).addTo(map);

    return () => {
      map.removeLayer(flightPath);
      map.removeLayer(arrowDecorator);
    };
  }, [from, to, map]);

  return null;
};

export default AnimatedFlightPath;
