import axios, { AxiosError, InternalAxiosRequestConfig } from 'axios';
import Cookies from 'js-cookie';
import type {
  AnalyticsPoint,
  DeliveryExecutive,
  KPIData,
  LoginResponse,
  PaginatedResponse,
  Shipment,
  ShipmentHistoryEntry,
  ShipmentQueryParams,
} from '@/types';
import { normalizeStatus } from '@/lib/status';

const BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000/api';
const TOKEN_COOKIE = 'logi_access_token';

export const api = axios.create({
  baseURL: BASE_URL,
  headers: { 'Content-Type': 'application/json' },
});

api.interceptors.request.use((config: InternalAxiosRequestConfig) => {
  const token = Cookies.get(TOKEN_COOKIE);
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

api.interceptors.response.use(
  (response) => response,
  (error: AxiosError) => {
    if (error.response?.status === 401 && typeof window !== 'undefined') {
      Cookies.remove(TOKEN_COOKIE);
      if (!window.location.pathname.startsWith('/login')) {
        window.location.href = '/login';
      }
    }
    return Promise.reject(error);
  },
);

export function setAccessToken(token: string) {
  Cookies.set(TOKEN_COOKIE, token, { expires: 1, sameSite: 'lax' });
}

export function clearAccessToken() {
  Cookies.remove(TOKEN_COOKIE);
}

export function getAccessToken() {
  return Cookies.get(TOKEN_COOKIE);
}

function normalizeShipment(raw: any): Shipment {
  return {
    id: raw.id ?? raw._id ?? raw.shipmentId,
    trackingNumber: raw.trackingNumber ?? raw.tracking_number ?? '',
    origin:
      raw.pickupAddress ?? raw.pickup_address ?? raw.origin ?? raw.from ?? '',
    destination:
      raw.deliveryAddress ??
      raw.delivery_address ??
      raw.destination ??
      raw.to ??
      '',
    status:
      normalizeStatus(raw.status) ??
      raw.status?.toString().toLowerCase() ??
      'pending',
    executiveId: raw.executiveId ?? raw.executive_id ?? undefined,
    executive:
      raw.deliveryExecutive ??
      raw.deliveryExecutive ??
      raw.executive ??
      undefined,
    customerName: raw.customerName ?? raw.customer_name ?? '',
    customerPhone: raw.customerPhone ?? raw.customer_phone ?? undefined,
    weightKg:
      raw.packageWeight ?? raw.package_weight ?? raw.weightKg ?? undefined,
    estimatedDelivery:
      raw.estimatedDelivery ?? raw.estimated_delivery ?? undefined,
    deliveredAt: raw.deliveredAt ?? raw.delivered_at ?? undefined,
    createdAt: raw.createdAt ?? raw.created_at,
    updatedAt: raw.updatedAt ?? raw.updated_at,
  };
}

function normalizeShipmentHistoryEntry(entry: any): ShipmentHistoryEntry {
  return {
    ...entry,
    status:
      normalizeStatus(entry.status) ??
      entry.status?.toString().toLowerCase() ??
      ('pending' as const),
  };
}

// --- Auth: POST /api/auth/login, POST /api/auth/logout, GET /api/auth/profile ---
export async function login(email: string, password: string) {
  const { data } = await api.post<{
    success: boolean;
    message: string;
    data: LoginResponse;
  }>('/auth/login', { email, password });
  return data.data;
}

export async function logout() {
  await api.post('/auth/logout');
}

export async function getProfile() {
  const { data } = await api.get<{
    success: boolean;
    data: LoginResponse['user'];
  }>('/auth/profile');
  return data.data;
}

// --- Dashboard: GET /api/dashboard/kpis, GET /api/dashboard/analytics ---
export async function getKPIs() {
  const { data } = await api.get<{ success: boolean; data: KPIData }>(
    '/dashboard/kpis',
  );
  return data.data;
}

export async function getAnalytics(range: '7d' | '30d' | '90d' = '30d') {
  const { data } = await api.get<{ success: boolean; data: AnalyticsPoint[] }>(
    '/dashboard/analytics',
    {
      params: { range },
    },
  );
  return data.data;
}

// --- Shipments: /api/shipments ---
export async function getShipments(params: ShipmentQueryParams) {
  const { data } = await api.get<any>('/shipments', { params });
  const shipments = (data.data || []).map(normalizeShipment);
  const pagination = data.pagination || data.meta || {};
  return {
    data: shipments,
    meta: {
      page: pagination.page || 1,
      limit: pagination.limit || params.limit || 10,
      total: pagination.total || 0,
      totalPages: pagination.totalPages || 1,
    },
  } as PaginatedResponse<Shipment>;
}

export async function getShipmentById(id: string) {
  const { data } = await api.get<any>(`/shipments/${id}`);
  return normalizeShipment(data.data);
}

export async function getShipmentHistory(id: string) {
  const { data } = await api.get<any>(`/shipments/history/${id}`);
  return (data.data || []).map(normalizeShipmentHistoryEntry);
}

export async function createShipment(payload: Partial<Shipment>) {
  const { data } = await api.post<Shipment>('/shipments', payload);
  return data;
}

export async function updateShipment(id: string, payload: Partial<Shipment>) {
  const { data } = await api.put<Shipment>(`/shipments/${id}`, payload);
  return data;
}

export async function updateShipmentStatus(
  id: string,
  status: Shipment['status'],
) {
  const { data } = await api.patch<Shipment>(`/shipments/${id}/status`, {
    status,
  });
  return data;
}

export async function deleteShipment(id: string) {
  await api.delete(`/shipments/${id}`);
}

// --- Delivery Executives: /api/delivery-executives ---
export async function getExecutives() {
  const { data } = await api.get<DeliveryExecutive[]>('/delivery-executives');
  return data;
}
