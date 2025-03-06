import axios from 'axios';

const fetchHotels = async (hotelQuery, location) => {
  const response = await axios.get(
    `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(
      `${hotelQuery} ${location}`,
    )}`,
  );

  return response.data;
};

export default { fetchHotels };
