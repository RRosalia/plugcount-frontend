"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { api } from "@/lib/api";
import type { Integration, UserIntegration } from "@/types";
import { ArrowLeft, Check, ExternalLink, Loader2, Unplug } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";

const PROVIDER_ICONS: Record<string, string> = {
  youtube: "https://www.youtube.com/favicon.ico",
  twitter: "https://abs.twimg.com/favicons/twitter.3.ico",
  github: "https://github.com/favicon.ico",
  shopify: "https://cdn.shopify.com/shopifycloud/web/assets/v1/favicon-default.ico",
  stripe: "https://stripe.com/favicon.ico",
};

const PROVIDER_METRICS: Record<string, string[]> = {
  youtube: ["subscribers", "views", "videos"],
  twitter: ["followers", "tweets", "likes"],
  github: ["stars", "forks", "followers"],
  shopify: ["orders", "revenue", "customers"],
  stripe: ["revenue", "customers", "subscriptions"],
};

export default function IntegrationsPage() {
  const [integrations, setIntegrations] = useState<Integration[]>([]);
  const [userIntegrations, setUserIntegrations] = useState<UserIntegration[]>([]);
  const [loading, setLoading] = useState(true);
  const [connecting, setConnecting] = useState<string | null>(null);
  const [disconnecting, setDisconnecting] = useState<string | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [integrationsRes, userIntegrationsRes] = await Promise.all([
          api.getIntegrations(),
          api.getUserIntegrations().catch(() => ({ data: [] })),
        ]);
        setIntegrations(integrationsRes.data);
        setUserIntegrations(userIntegrationsRes.data);
      } catch (err) {
        console.error("Failed to load integrations:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const isConnected = (slug: string) => {
    return userIntegrations.some((ui) => ui.integration.slug === slug);
  };

  const getConnectedIntegration = (slug: string) => {
    return userIntegrations.find((ui) => ui.integration.slug === slug);
  };

  const handleConnect = async (provider: string) => {
    setConnecting(provider);
    try {
      const { url } = await api.getOAuthRedirectUrl(provider);
      window.location.href = url;
    } catch (err) {
      console.error("Failed to get OAuth URL:", err);
      setConnecting(null);
    }
  };

  const handleDisconnect = async (provider: string) => {
    setDisconnecting(provider);
    try {
      await api.disconnectIntegration(provider);
      setUserIntegrations((prev) =>
        prev.filter((ui) => ui.integration.slug !== provider)
      );
    } catch (err) {
      console.error("Failed to disconnect:", err);
    } finally {
      setDisconnecting(null);
    }
  };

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
        <div className="container mx-auto px-4 py-4 flex items-center gap-4">
          <Link href="/dashboard">
            <Button variant="ghost" size="icon">
              <ArrowLeft className="h-4 w-4" />
            </Button>
          </Link>
          <h1 className="text-xl font-semibold">Integrations</h1>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h2 className="text-2xl font-bold">Connect Your Accounts</h2>
          <p className="text-muted-foreground">
            Link your accounts to display real-time metrics on your PlugCount devices
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {integrations.map((integration) => {
            const connected = isConnected(integration.slug);
            const connectedData = getConnectedIntegration(integration.slug);
            const metrics = PROVIDER_METRICS[integration.slug] || [];

            return (
              <Card key={integration.id} className={connected ? "border-green-500/50" : ""}>
                <CardHeader>
                  <div className="flex items-center gap-3">
                    <img
                      src={integration.icon_url || PROVIDER_ICONS[integration.slug]}
                      alt={integration.name}
                      className="w-8 h-8 rounded"
                    />
                    <div className="flex-1">
                      <CardTitle className="text-lg flex items-center gap-2">
                        {integration.name}
                        {connected && <Check className="h-4 w-4 text-green-500" />}
                      </CardTitle>
                      {connected && connectedData?.external_username && (
                        <CardDescription>@{connectedData.external_username}</CardDescription>
                      )}
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground mb-4">
                    {integration.description}
                  </p>

                  {metrics.length > 0 && (
                    <div className="mb-4">
                      <p className="text-xs text-muted-foreground mb-2">Available metrics:</p>
                      <div className="flex flex-wrap gap-1">
                        {metrics.map((metric) => (
                          <span
                            key={metric}
                            className="px-2 py-0.5 bg-muted text-muted-foreground text-xs rounded"
                          >
                            {metric}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  {connected ? (
                    <Button
                      variant="outline"
                      size="sm"
                      className="w-full"
                      onClick={() => handleDisconnect(integration.slug)}
                      disabled={disconnecting === integration.slug}
                    >
                      {disconnecting === integration.slug ? (
                        <Loader2 className="h-4 w-4 animate-spin mr-2" />
                      ) : (
                        <Unplug className="h-4 w-4 mr-2" />
                      )}
                      Disconnect
                    </Button>
                  ) : (
                    <Button
                      size="sm"
                      className="w-full"
                      onClick={() => handleConnect(integration.slug)}
                      disabled={connecting === integration.slug}
                    >
                      {connecting === integration.slug ? (
                        <Loader2 className="h-4 w-4 animate-spin mr-2" />
                      ) : (
                        <ExternalLink className="h-4 w-4 mr-2" />
                      )}
                      Connect
                    </Button>
                  )}
                </CardContent>
              </Card>
            );
          })}
        </div>
      </main>
    </div>
  );
}
