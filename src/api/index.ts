import axios from 'axios';

const api = axios.create({
    baseURL: 'http://localhost:8000/api',
    headers: {
        'Content-Type': 'application/json',
    },
});

export const sendContactMessage = (data: object) => api.post('/contact', data);

export const submitApplication = (data: FormData) => api.post('/apply', data, {
    headers: { 'Content-Type': 'multipart/form-data' },
});

export const getProjects = () => api.get('/projects');
export const getTeam     = () => api.get('/team');
export const getJobs = () => api.get('/jobs');
export const getServices = () => api.get('/services');

export default api;