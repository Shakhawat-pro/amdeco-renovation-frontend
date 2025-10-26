// useAxiosSecure.js
import axios from 'axios';

const axiosSecure = axios.create({
  // baseURL: 'http://localhost:5001/api',
  baseURL: 'https://amdeco-renovation.fr/api',
//  baseURL: 'https://backend-two-ruby-25.vercel.app',
  withCredentials: true,
});

axiosSecure.interceptors.response.use(
  res => res,
  error => {
    if (error.response?.status === 440) {
      localStorage.removeItem('access-token');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

const useAxiosSecure = () => {
  return axiosSecure; // ✅ return the actual axios instance
};

export default useAxiosSecure;
