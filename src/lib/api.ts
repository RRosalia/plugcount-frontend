import type {
  Device,
  DeviceIntegration,
  Integration,
  PairDeviceResponse,
  User,
  UserIntegration,
} from "@/types";

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000/api";

class ApiClient {
  private token: string | null = null;

  setToken(token: string | null) {
    this.token = token;
    if (typeof window !== "undefined") {
      if (token) {
        localStorage.setItem("auth_token", token);
      } else {
        localStorage.removeItem("auth_token");
      }
    }
  }

  getToken(): string | null {
    if (this.token) return this.token;
    if (typeof window !== "undefined") {
      this.token = localStorage.getItem("auth_token");
    }
    return this.token;
  }

  private async request<T>(
    endpoint: string,
    options: RequestInit = {}
  ): Promise<T> {
    const token = this.getToken();
    const headers: HeadersInit = {
      "Content-Type": "application/json",
      Accept: "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...options.headers,
    };

    const response = await fetch(`${API_BASE_URL}${endpoint}`, {
      ...options,
      headers,
    });

    if (!response.ok) {
      const error = await response.json().catch(() => ({
        error: { message: "An error occurred" },
      }));
      throw new Error(error.error?.message || "An error occurred");
    }

    if (response.status === 204) {
      return {} as T;
    }

    return response.json();
  }

  // Auth
  async login(email: string, password: string): Promise<{ token: string; user: User }> {
    const response = await this.request<{ token: string; user: User }>("/auth/login", {
      method: "POST",
      body: JSON.stringify({ email, password }),
    });
    this.setToken(response.token);
    return response;
  }

  async register(name: string, email: string, password: string): Promise<{ token: string; user: User }> {
    const response = await this.request<{ token: string; user: User }>("/auth/register", {
      method: "POST",
      body: JSON.stringify({ name, email, password, password_confirmation: password }),
    });
    this.setToken(response.token);
    return response;
  }

  async logout(): Promise<void> {
    await this.request("/auth/logout", { method: "POST" });
    this.setToken(null);
  }

  async getUser(): Promise<User> {
    return this.request<User>("/user");
  }

  // Devices
  async pairDevice(code: string): Promise<PairDeviceResponse> {
    return this.request<PairDeviceResponse>("/devices/pair", {
      method: "POST",
      body: JSON.stringify({ pairing_code: code }),
    });
  }

  async getDevices(): Promise<{ data: Device[] }> {
    return this.request<{ data: Device[] }>("/devices");
  }

  async getDevice(id: number): Promise<{ data: Device }> {
    return this.request<{ data: Device }>(`/devices/${id}`);
  }

  // Integrations
  async getIntegrations(): Promise<{ data: Integration[] }> {
    return this.request<{ data: Integration[] }>("/integrations");
  }

  async getUserIntegrations(): Promise<{ data: UserIntegration[] }> {
    return this.request<{ data: UserIntegration[] }>("/user/integrations");
  }

  async getOAuthRedirectUrl(provider: string): Promise<{ url: string }> {
    return this.request<{ url: string }>(`/oauth/${provider}/redirect`);
  }

  async disconnectIntegration(provider: string): Promise<void> {
    return this.request(`/oauth/${provider}`, { method: "DELETE" });
  }

  // Device Integrations
  async getDeviceIntegrations(deviceId: number): Promise<{ data: DeviceIntegration[] }> {
    return this.request<{ data: DeviceIntegration[] }>(`/devices/${deviceId}/integrations`);
  }

  async linkDeviceIntegration(
    deviceId: number,
    userIntegrationId: number,
    metricType: string,
    displayConfig?: { label?: string; color?: string; refresh_interval?: number }
  ): Promise<{ data: DeviceIntegration }> {
    return this.request<{ data: DeviceIntegration }>("/device-integrations", {
      method: "POST",
      body: JSON.stringify({
        device_id: deviceId,
        user_integration_id: userIntegrationId,
        metric_type: metricType,
        display_config: displayConfig,
      }),
    });
  }

  async unlinkDeviceIntegration(id: number): Promise<void> {
    return this.request(`/device-integrations/${id}`, { method: "DELETE" });
  }
}

export const api = new ApiClient();
