import axios from 'axios';
import { useAuthStore } from '../store/auth.store';

const apiBaseUrl = import.meta.env.VITE_API_URL || '/api';

export const api = axios.create({
  baseURL: apiBaseUrl,
  headers: {
    'Content-Type': 'application/json',
  },
});

api.interceptors.request.use((config) => {
  const token = useAuthStore.getState().token;

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

export type CollectionResponse<T> = T[] | { data: T[] };
export type EntityResponse<T> = T | { data: T };

export function unwrapCollection<T>(response: CollectionResponse<T>): T[] {
  return Array.isArray(response) ? response : response.data;
}

export function unwrapEntity<T>(response: EntityResponse<T>): T {
  if (
    typeof response === 'object' &&
    response !== null &&
    'data' in response
  ) {
    return response.data;
  }

  return response;
}

export function getErrorMessage(error: unknown): string {
  if (axios.isAxiosError<{ message?: string | string[] }>(error)) {
    const axiosError = error;
    const message = axiosError.response?.data?.message;

    if (Array.isArray(message)) {
      return message.join('. ');
    }

    if (message) {
      return message;
    }

    if (axiosError.code === 'ERR_NETWORK') {
      return 'No se pudo conectar con el servidor. Comprueba que la API esté activa.';
    }
  }

  if (error instanceof Error) {
    return error.message;
  }

  return 'Ocurrió un error inesperado.';
}
