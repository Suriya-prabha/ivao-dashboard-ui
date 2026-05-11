import axios from 'axios';

// const api = axios.create({ baseURL: '[localhost](http://localhost:8000/api/whazzup)' });

// export const fetchSummary  = () => api.get('/summary').then(r => r.data);
// export const fetchPilots   = () => api.get('/pilots').then(r => r.data);
// export const fetchAirports = () => api.get('/airports').then(r => r.data);
// export const fetchAircraft = () => api.get('/aircraft').then(r => r.data);

const API = axios.create({
  baseURL: "http://127.0.0.1:8000/api",
});

export const fetchSummary = async () => {
  const res = await API.get("/summary");
  return res.data;
};

export const fetchPilots = async () => {
  const res = await API.get("/pilots");
  return res.data;
};

export const fetchAirports = async () => {
  const res = await API.get("/airports");
  return res.data;
};

export const fetchAircraft = async () => {
  const res = await API.get("/aircraft");
  return res.data;
};