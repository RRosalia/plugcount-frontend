"use client";

import { PairingCodeInput } from "@/components/PairingCodeInput";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { api } from "@/lib/api";
import { CheckCircle, Loader2, XCircle } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";

type Status = "idle" | "loading" | "success" | "error";

export default function ActivatePage() {
  const router = useRouter();
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState<string | null>(null);
  const [deviceName, setDeviceName] = useState<string | null>(null);

  const handleCodeComplete = async (code: string) => {
    setStatus("loading");
    setError(null);

    try {
      const response = await api.pairDevice(code);
      setDeviceName(response.data.device.name || response.data.device.uuid);
      setStatus("success");

      setTimeout(() => {
        router.push("/dashboard");
      }, 2000);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to pair device");
      setStatus("error");
    }
  };

  const handleReset = () => {
    setStatus("idle");
    setError(null);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-background to-muted p-4">
      <Card className="w-full max-w-md">
        <CardHeader className="text-center">
          <CardTitle className="text-2xl">Activate Your Device</CardTitle>
          <CardDescription>
            Enter the 6-digit code displayed on your PlugCount device
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          {status === "idle" && (
            <PairingCodeInput onComplete={handleCodeComplete} />
          )}

          {status === "loading" && (
            <div className="flex flex-col items-center gap-4 py-8">
              <Loader2 className="h-12 w-12 animate-spin text-primary" />
              <p className="text-muted-foreground">Pairing your device...</p>
            </div>
          )}

          {status === "success" && (
            <div className="flex flex-col items-center gap-4 py-8">
              <CheckCircle className="h-12 w-12 text-green-500" />
              <div className="text-center">
                <p className="font-medium">Device paired successfully!</p>
                <p className="text-muted-foreground text-sm mt-1">
                  {deviceName}
                </p>
              </div>
              <p className="text-sm text-muted-foreground">
                Redirecting to dashboard...
              </p>
            </div>
          )}

          {status === "error" && (
            <div className="flex flex-col items-center gap-4 py-8">
              <XCircle className="h-12 w-12 text-destructive" />
              <div className="text-center">
                <p className="font-medium text-destructive">Pairing failed</p>
                <p className="text-muted-foreground text-sm mt-1">{error}</p>
              </div>
              <Button onClick={handleReset} variant="outline">
                Try Again
              </Button>
            </div>
          )}

          <div className="text-center text-sm text-muted-foreground">
            <p>
              Don&apos;t see a code?{" "}
              <a href="/help" className="text-primary hover:underline">
                Get help
              </a>
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
