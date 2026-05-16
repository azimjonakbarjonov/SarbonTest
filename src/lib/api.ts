import axios from 'axios';
import { CargoFilters, CargoListResponse } from '@/types/cargo';

const BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || 'https://api.sarbon.me/v1';
const CLIENT_TOKEN = process.env.NEXT_PUBLIC_CLIENT_TOKEN || '';
const USER_TOKEN = process.env.NEXT_PUBLIC_USER_TOKEN || '';

const apiClient = axios.create({
  baseURL: BASE_URL,
  headers: {
    'X-Device-Type': 'web',
    'X-Language': 'uz',
    'X-Client-Token': CLIENT_TOKEN,
    'X-User-Token': USER_TOKEN,
    Accept: '*/*',
  },
});

export async function fetchCargos(filters: CargoFilters): Promise<CargoListResponse> {
  const params = new URLSearchParams({
    page: String(filters.page),
    limit: String(filters.limit),
    sort: filters.sort,
    status: filters.status,
  });

  const response = await apiClient.get<CargoListResponse>(
    `/dispatchers/cargo/all?${params.toString()}`
  );
  return response.data;
}
