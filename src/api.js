import axios from 'axios';

const API_BASE = 'http://127.0.0.1:8000';

const api = axios.create({
  baseURL: API_BASE,
});

export function setAuthToken(token) {
  if (token) {
    api.defaults.headers.common.Authorization = `Bearer ${token}`;
  } else {
    delete api.defaults.headers.common.Authorization;
  }
}

export async function signup(data) {
  const response = await api.post('/auth/signup', data);
  return response.data;
}

export async function login(data) {
  const response = await api.post('/auth/login', data);
  return response.data;
}

export async function fetchListings() {
  const response = await api.get('/listings');
  return response.data;
}

export async function fetchMyListings() {
  const response = await api.get('/listings/my');
  return response.data;
}

export async function createListing(data) {
  const response = await api.post('/listings', data);
  return response.data;
}
