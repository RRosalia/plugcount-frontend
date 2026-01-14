export interface User {
  id: number;
  name: string;
  email: string;
}

export interface Device {
  id: number;
  uuid: string;
  name: string | null;
  mac_address: string | null;
  firmware_version: string | null;
  is_online: boolean;
  last_seen_at: string | null;
  created_at: string;
}

export interface Integration {
  id: number;
  slug: string;
  name: string;
  description: string | null;
  icon_url: string | null;
}

export interface UserIntegration {
  id: number;
  integration: Integration;
  external_username: string | null;
  created_at: string;
}

export interface DeviceIntegration {
  id: number;
  device_id: number;
  user_integration_id: number;
  metric_type: string;
  display_config: DisplayConfig | null;
  is_active: boolean;
  last_value: string | null;
  last_synced_at: string | null;
}

export interface DisplayConfig {
  label?: string;
  color?: string;
  refresh_interval?: number;
}

export interface PairDeviceResponse {
  data: {
    device: Device;
    message: string;
  };
}

export interface ApiError {
  error: {
    message: string;
  };
}
