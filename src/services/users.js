import axios from 'axios';
import AuthApi from './auth';

const BASE_URL = import.meta.env.VITE_BACKEND_URL;
const BACKEND_URL = `${BASE_URL}/api/users`;

const createUser = async (idToken, userData) => {
  const response = await axios.post(`${BACKEND_URL}`, userData, {
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${idToken}`,
    },
  });
  return response.data;
};

const fetchOwnUser = async (idToken) => {
  const response = await axios.get(`${BACKEND_URL}`, {
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${idToken}`,
    },
  });
  return response.data;
};

const fetchPublicUser = async (idToken, idToFetch) => {
  const response = await axios.get(`${BACKEND_URL}/${idToFetch}`, {
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${idToken}`,
    },
  });
  return response.data;
};

const fetchUserByEmail = async (email) => {
  const idToken = await AuthApi.getUser().getIdToken();
  const response = await axios.post(
    `${BACKEND_URL}/search`,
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

export default {
  createUser,
  fetchOwnUser,
  fetchPublicUser,
  fetchUserByEmail,
};
