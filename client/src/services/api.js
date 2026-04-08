import axios from 'axios';

const API = axios.create({
  baseURL: 'https://devclash-xi6i.onrender.com/api',
  headers: {
    'Content-Type': 'application/json'
  }
});

// Register a participant
export const registerParticipant = async (data) => {
  const response = await API.post('/register', data);
  return response.data;
};

// Submit contact message
export const submitContact = async (data) => {
  const response = await API.post('/contact', data);
  return response.data;
};

// Get all participants
export const getParticipants = async () => {
  const response = await API.get('/participants');
  return response.data;
};

export default API;
