import axios, { type AxiosInstance } from 'axios';
import { useUserSession } from './userSession';

let api: AxiosInstance;

function setupInterceptors(instance: AxiosInstance) {
  instance.interceptors.request.use((config: any) => {
    const userSession = useUserSession();
    if (userSession.isLoggedIn) {
      config.headers = {
        ...config.headers,
        Authorization: `Bearer ${userSession.token}`,
      };
    }
    return config;
  });

  instance.interceptors.response.use(
    (response) => response,
    async (error) => {
      if (axios.isCancel(error)) {
        return Promise.reject(error);
      }
      
      const userSession = useUserSession();
      if (error?.response?.status === 401) {
        userSession.logoutUser();
        window.location.href = '/login';
      }
      
      return Promise.reject(error);
    }
  );
}

export function createApi() {
  api = axios.create({
    baseURL: import.meta.env.VITE_BASE_API_URL || '/api',
  });
  setupInterceptors(api);
  return api;
}

export function useApi() {
  if (!api) {
    createApi();
  }
  return api;
}
export function useApi360() {
  return useApi();
}
