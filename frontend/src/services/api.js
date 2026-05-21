import axios from 'axios';
import store from '../redux/store';
import { logout } from '../redux/authSlice';

// Create an Axios instance
const api = axios.create({
    baseURL: '/api', // Relative to the domain
    withCredentials: true, // For sending cookies
    headers: {
        'Content-Type': 'application/json',
    },
});

// Response interceptor to handle errors globally 
api.interceptors.response.use(
    (response) => {
        return response;
    },
    (error) => {
        // If we get a 401 Unauthorized, dispatch logout
        if (error.response && error.response.status === 401) {
            store.dispatch(logout()); // Assuming standard logout
        }
        return Promise.reject(error);
    }
);

export default api;
