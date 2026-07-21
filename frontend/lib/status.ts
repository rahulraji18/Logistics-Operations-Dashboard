import type { ShipmentStatus } from '@/types';

const STATUS_NORMALIZATION: Record<string, ShipmentStatus> = {
  pending: 'pending',
  in_transit: 'in_transit',
  delivered: 'delivered',
  delayed: 'delayed',
  cancelled: 'cancelled',
  picked_up: 'in_transit',
  out_for_delivery: 'in_transit',
  failed: 'delayed',
  PENDING: 'pending',
  IN_TRANSIT: 'in_transit',
  DELIVERED: 'delivered',
  DELAYED: 'delayed',
  CANCELLED: 'cancelled',
  PICKED_UP: 'in_transit',
  OUT_FOR_DELIVERY: 'in_transit',
  FAILED: 'delayed',
};

export const STATUS_META: Record<
  ShipmentStatus,
  { label: string; color: string; bg: string }
> = {
  pending: { label: 'Pending', color: '#6E7FA3', bg: '#EEF0F6' },
  in_transit: { label: 'In transit', color: '#B15E1F', bg: '#FDF0E4' },
  delivered: { label: 'Delivered', color: '#0F9E8E', bg: '#E7F7F4' },
  delayed: { label: 'Delayed', color: '#E5484D', bg: '#FDECED' },
  cancelled: { label: 'Cancelled', color: '#667085', bg: '#F2F4F7' },
};

export function normalizeStatus(
  value?: string | null,
): ShipmentStatus | undefined {
  if (!value) return undefined;
  const key = value.trim();
  return STATUS_NORMALIZATION[key] ?? STATUS_NORMALIZATION[key.toLowerCase()];
}

export function getStatusMeta(value?: string | null) {
  const status = normalizeStatus(value);
  return status ? STATUS_META[status] : undefined;
}

export function formatDate(iso?: string) {
  if (!iso) return '—';
  return new Date(iso).toLocaleDateString(undefined, {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

export function formatDateTime(iso?: string) {
  if (!iso) return '—';
  return new Date(iso).toLocaleString(undefined, {
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}
