"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { api } from "@/lib/api";
import type { Device } from "@/types";
import { Cpu, Loader2, Plus, Settings, Wifi, WifiOff } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";

export default function DashboardPage() {
  const [devices, setDevices] = useState<Device[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchDevices = async () => {
      try {
        const response = await api.getDevices();
        setDevices(response.data);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Failed to load devices");
      } finally {
        setLoading(false);
      }
    };

    fetchDevices();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <h1 className="text-xl font-semibold">PlugCount</h1>
          <nav className="flex items-center gap-4">
            <Link href="/dashboard/integrations">
              <Button variant="ghost" size="sm">
                Integrations
              </Button>
            </Link>
            <Link href="/activate">
              <Button size="sm">
                <Plus className="h-4 w-4 mr-2" />
                Add Device
              </Button>
            </Link>
          </nav>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h2 className="text-2xl font-bold">Your Devices</h2>
          <p className="text-muted-foreground">Manage your PlugCount devices and integrations</p>
        </div>

        {error && (
          <Card className="mb-8 border-destructive">
            <CardContent className="pt-6">
              <p className="text-destructive">{error}</p>
            </CardContent>
          </Card>
        )}

        {devices.length === 0 ? (
          <Card>
            <CardContent className="flex flex-col items-center justify-center py-12">
              <Cpu className="h-12 w-12 text-muted-foreground mb-4" />
              <h3 className="font-medium text-lg mb-2">No devices yet</h3>
              <p className="text-muted-foreground text-center mb-4">
                Pair your first PlugCount device to get started
              </p>
              <Link href="/activate">
                <Button>
                  <Plus className="h-4 w-4 mr-2" />
                  Add Your First Device
                </Button>
              </Link>
            </CardContent>
          </Card>
        ) : (
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {devices.map((device) => (
              <DeviceCard key={device.id} device={device} />
            ))}
          </div>
        )}
      </main>
    </div>
  );
}

function DeviceCard({ device }: { device: Device }) {
  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="text-lg">{device.name || "Unnamed Device"}</CardTitle>
          <div className="flex items-center gap-2">
            {device.is_online ? (
              <Wifi className="h-4 w-4 text-green-500" />
            ) : (
              <WifiOff className="h-4 w-4 text-muted-foreground" />
            )}
          </div>
        </div>
        <CardDescription className="font-mono text-xs">{device.uuid}</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-2 text-sm">
          {device.firmware_version && (
            <div className="flex justify-between">
              <span className="text-muted-foreground">Firmware</span>
              <span>{device.firmware_version}</span>
            </div>
          )}
          {device.last_seen_at && (
            <div className="flex justify-between">
              <span className="text-muted-foreground">Last seen</span>
              <span>{new Date(device.last_seen_at).toLocaleString()}</span>
            </div>
          )}
        </div>
        <div className="mt-4 flex gap-2">
          <Link href={`/dashboard/devices/${device.id}`} className="flex-1">
            <Button variant="outline" size="sm" className="w-full">
              <Settings className="h-4 w-4 mr-2" />
              Configure
            </Button>
          </Link>
        </div>
      </CardContent>
    </Card>
  );
}
