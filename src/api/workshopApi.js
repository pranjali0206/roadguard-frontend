import axios from 'axios';

const BASE_URL = 'http://localhost:8080/api/workshops';

export const getNearbyWorkshops = (lat, lng, radius = 10) =>
  axios.get(`${BASE_URL}/nearby`, { params: { lat, lng, radius } });

export const getAllWorkshops = () =>
  axios.get(BASE_URL);