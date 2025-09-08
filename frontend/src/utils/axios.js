import axios from 'axios';
import { baseURL } from './api';

const axiosInstance = axios.create({
  baseURL: baseURL,
  timeout: 20000,
  headers: {
    'Content-Type': 'application/json',
    Accept: 'application/json',
  },
});

axiosInstance.interceptors.request.use(
  function (config) {
    const accessToken = localStorage.getItem('token');
    if (accessToken) {
      config.headers.Authorization = `Bearer ${accessToken}`;
    }
    return config;
  },
  error => {
    return Promise.reject(error);
  }
);

axiosInstance.interceptors.response.use(
  function (response) {
    // console.log(response)
    return response;
  },
  error => {
    if (error.response) {
      if (error.response.status === 401) {
        window.location.href = '/login';
      } else if (error.response.status === 500) {
        console.error(' server error ,please try again later');
      }
    } else if (error.code === 'ECONNABORTED') {
      console.error(' Request timeout. please try again later');
    }
    return Promise.reject(error);
  }
);

export default axiosInstance;
