import { API_URL } from '@/shared/config/api';

// Базовая обёртка над fetch с автоматическим парсингом JSON
export async function apiGet<T>(endpoint: string): Promise<T> {
  const response = await fetch(`${API_URL}${endpoint}`);

  if (!response.ok) {
    throw new Error(`Ошибка запроса: ${response.status} ${response.statusText}`);
  }

  return response.json() as Promise<T>;
}
