import axios from 'axios';

const BASE_URL = import.meta.env.VITE_BACKEND_URL;
const BACKEND_URL = `${BASE_URL}/api/trips`;

const createTrip = async (idToken, tripData) => {
  const response = await axios.post(`${BACKEND_URL}`, tripData, {
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${idToken}`,
    },
  });
  return response.data;
};

const fetchTrip = async (idToken, tripId) => {
  const response = await axios.get(`${BACKEND_URL}/${tripId}`, {
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${idToken}`,
    },
  });
  return response.data;
};

const fetchTripAnonymously = async (idToken, tripId) => {
  const response = await axios.get(`${BACKEND_URL}/${tripId}?anonymous=true`, {
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${idToken}`,
    },
  });
  return response.data;
};

const joinTrip = async (idToken, tripId) => {
  const response = await axios.patch(
    `${BACKEND_URL}/${tripId}/members/join`,
    {},
    {
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${idToken}`,
      },
    },
  );
  return response.data;
};

const removeFromTrip = async (idToken, tripId) => {
  const response = await axios.patch(
    `${BACKEND_URL}/${tripId}/members/leave`,
    {},
    {
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${idToken}`,
      },
    },
  );
  return response.data;
};

const updateDates = async (idToken, tripId, tripDates) => {
  const response = await axios.post(
    `${BACKEND_URL}/${tripId}/members/dates`,
    tripDates,
    {
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${idToken}`,
      },
    },
  );
  return response.data;
};

const inviteMember = async (idToken, tripId, email) => {
  const response = await axios.post(
    `${BACKEND_URL}/${tripId}/members/invite`,
    { email },
    {
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${idToken}`,
      },
    },
  );
  return response.data;
};

const addFlights = async (idToken, tripId, flights, type) => {
  const response = await axios.post(
    `${BACKEND_URL}/${tripId}/members/flights/${type}`,
    { flights },
    {
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${idToken}`,
      },
    },
  );
  return response.data;
};

const setHotel = async (idToken, tripId, hotelFields) => {
  const response = await axios.patch(
    `${BACKEND_URL}/${tripId}/hotel`,
    hotelFields,
    {
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${idToken}`,
      },
    },
  );
  return response.data;
};

export default {
  createTrip,
  fetchTrip,
  fetchTripAnonymously,
  joinTrip,
  removeFromTrip,
  updateDates,
  inviteMember,
  addFlights,
  setHotel,
};
