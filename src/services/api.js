import axios from 'axios';

const ROOT_URL = 'http://localhost:9090/api';

export const createUser = async (idToken, userData) => {
  const response = await axios.post(`${ROOT_URL}/users`, userData, {
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${idToken}`,
    },
  });
  return response.data;
};

export const fetchUser = async (idToken) => {
  const response = await axios.get(`${ROOT_URL}/users`, {
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${idToken}`,
    },
  });
  return response.data;
};

export const temp = null;
