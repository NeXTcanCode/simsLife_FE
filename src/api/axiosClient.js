import axios from 'axios';
const api=axios.create({baseURL:import.meta.env.VITE_API_URL||'http://localhost:5001/api'});
api.interceptors.request.use(config=>{const token=localStorage.getItem('simlife_token');if(token) config.headers.Authorization='Bearer '+token;return config;});
api.interceptors.response.use(r=>r,e=>{if(e.response?.status===401&&!e.config?.url?.startsWith('/auth/')){localStorage.removeItem('simlife_token');localStorage.removeItem('simlife_user');window.location.assign('/login');}return Promise.reject(e);});
export default api;
