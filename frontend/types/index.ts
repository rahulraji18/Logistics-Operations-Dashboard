export type ShipmentStatus =
  | "pending"
  | "in_transit"
  | "delivered"
  | "delayed"
  | "cancelled";

export interface DeliveryExecutive {
  id: string;
  name: string;
  email: string;
  phone: string;
  vehicleNumber?: string;
  status: "active" | "inactive" | "on_leave";
  activeShipments?: number;
  rating?: number;
  createdAt: string;
}

export interface Shipment {
  id: string;
  trackingNumber: string;
  origin: string;
  destination: string;
  status: ShipmentStatus;
  executiveId?: string;
  executive?: Pick<DeliveryExecutive, "id" | "name" | "phone">;
  customerName: string;
  customerPhone?: string;
  weightKg?: number;
  estimatedDelivery?: string;
  deliveredAt?: string;
  createdAt: string;
  updatedAt: string;
}

export interface ShipmentHistoryEntry {
  id: string;
  status: ShipmentStatus;
  note?: string;
  location?: string;
  timestamp: string;
}

export interface PaginatedResponse<T> {
  data: T[];
  meta: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

export interface ShipmentQueryParams {
  page?: number;
  limit?: number;
  search?: string;
  status?: ShipmentStatus | "";
  executiveId?: string;
  sortBy?: string;
  order?: "ASC" | "DESC";
}

export interface KPIData {
  totalShipments: number;
  inTransit: number;
  deliveredToday: number;
  delayed: number;
  activeExecutives: number;
  onTimeRate: number; // percentage 0-100
}

export interface AnalyticsPoint {
  label: string; // e.g. date or week
  delivered: number;
  inTransit: number;
  delayed: number;
}

export interface AuthUser {
  id: string;
  name: string;
  email: string;
  role: "super_admin" | "admin" | "dispatcher";
}

export interface LoginResponse {
  accessToken: string;
  refreshToken?: string;
  user: AuthUser;
}
