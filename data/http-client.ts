import axios from 'axios';
import { router } from 'expo-router';
import { Config } from '@/config';
import { supabase } from '@/lib/supabase';

const httpClient = axios.create({
  baseURL: Config.apiUrl,
  timeout: 30000,
  headers: {
    'Content-Type': 'application/json',
  },
});

let isRedirecting = false;

httpClient.interceptors.request.use(async (config) => {
  const { data } = await supabase.auth.getSession();
  const token = data.session?.access_token;

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  if (__DEV__) {
    console.log(`[HTTP] ${config.method?.toUpperCase()} ${config.url}`);
    (config as any)._requestStart = Date.now();
  }

  return config;
});

httpClient.interceptors.response.use(
  (response) => {
    if (__DEV__) {
      const start = (response.config as any)._requestStart;
      const duration = start ? `${Date.now() - start}ms` : '?';
      console.log(`[HTTP] ${response.status} ${response.config.url} (${duration})`);
    }
    return response;
  },
  (error) => {
    if (__DEV__) {
      const start = error.config?._requestStart;
      const duration = start ? `${Date.now() - start}ms` : '?';
      console.log(`[HTTP] ERROR ${error.response?.status} ${error.config?.url} (${duration})`);
    }

    if (
      (error.response?.status === 401 || error.response?.status === 403) &&
      !isRedirecting
    ) {
      isRedirecting = true;
      router.replace('/auth/login');
      setTimeout(() => {
        isRedirecting = false;
      }, 2000);
    }

    return Promise.reject(error);
  },
);

export { httpClient };
