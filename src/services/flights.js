import axios from 'axios';

const API_KEY = import.meta.env.VITE_API_KEY;

const fetchFlight = async (flightNumber, flightDate) => {
  const response = await axios.get('http://api.aviationstack.com/v1/flights', {
    params: {
      access_key: API_KEY,
      flight_iata: flightNumber,
    },
  });
  return response.data;
};

export default { fetchFlight };
