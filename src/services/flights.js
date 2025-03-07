import axios from 'axios';

const API_KEY = import.meta.env.VITE_API_KEY;

const fetchFlight = async (flightNumber, flightDate) => {
  const response = await axios.get('https://api.aviationstack.com/v1/flights', {
    params: {
      access_key: API_KEY,
      flight_iata: flightNumber,
    },
  });
  return response.data;
};

const fetchCoordinates = async (location) => {
  try {
    const searchQuery = location.includes('Airport')
      ? location
      : `${location} Airport`;
    const response = await axios.get(
      `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(
        searchQuery,
      )}`,
    );
    const { data } = response;
    if (data.length > 0) {
      return [parseFloat(data[0].lat), parseFloat(data[0].lon)];
    }
  } catch (error) {
    console.error(`Error fetching coordinates for ${location}:`, error);
  }
  return null;
};

export default { fetchFlight, fetchCoordinates };
