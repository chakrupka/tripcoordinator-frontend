import { useEffect } from 'react';
import { useMap } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet-ant-path';
import 'leaflet-polylinedecorator';

const AnimatedFlightPath = ({ from, to }) => {
  const map = useMap();

  useEffect(() => {
    const straightLineCoords = [from, to];

    const flightPath = L.polyline.antPath(straightLineCoords, {
      delay: 800,
      dashArray: [10, 20],
      weight: 5,
      color: 'blue',
      pulseColor: 'white',
      opacity: 0.7,
    }).addTo(map);

    const arrowDecorator = L.polylineDecorator(L.polyline(straightLineCoords), {
      patterns: [
        {
          offset: '50%',
          repeat: 0,
          symbol: L.Symbol.arrowHead({
            pixelSize: 10,
            polygon: false,
            pathOptions: { stroke: true, color: 'black' },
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
