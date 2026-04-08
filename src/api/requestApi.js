import axios from 'axios';

const BASE_URL = 'http://localhost:8080/api/requests';

export const getAllRequests = () => axios.get(BASE_URL);
export const getRequestsByWorkshop = (workshopId) => axios.get(`${BASE_URL}/workshop/${workshopId}`);
export const getRequestsByUser = (email) => axios.get(`${BASE_URL}/user/${email}`);
export const updateRequestStatus = (id, status) => axios.patch(`${BASE_URL}/${id}/status`, { status });