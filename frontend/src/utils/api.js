export const baseURL = import.meta.env.VITE_BACKEND_URL;

export const API_PATHS = {
  AUTH: {
    LOGIN: '/api/auth/login',
    REGISTER: '/api/auth/register',
    GET_USER_INFO: '/api/auth/getUser',
  },
  DASHBOARD: {
    GET_DASHBOARD_DATA: '/api/dashboard/get',
  },
  INCOME: {
    ADD_INCOME: '/api/income/add',
    GET_INCOME: '/api/income/get',
    DELETE_INCOME: id => `/api/income/delete/${id}`,
  },
  EXPENSE: {
    ADD_EXPENSE: '/api/expense/add',
    GET_EXPENSE: '/api/expense/get',
    DELETE_EXPENSE: id => `/api/expense/delete/${id}`,
  },
  IMAGE: {
    UPLOAD_IMAGE: 'api/auth/uploads',
  },
};
