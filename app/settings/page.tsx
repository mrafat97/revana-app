"use client";
import React, { useEffect, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { CheckCircle2, XCircle, ExternalLink, Info, Shield } from "lucide-react";

interface KeyStatus {
  name: string;
  label: string;
  configured: boolean;
  hint: string;
}

interface ProviderStatus {
  name: string;
  platform: string;
  available: boolean;
}

interface SettingsData {
  keys: KeyStatus[];
  providers: ProviderStatus[];
}

export default function SettingsPage() {
  const [data, setData] = useState<SettingsData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/settings")
      .then((r) => r.json())
      .then(setData)
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="max-w-3xl mx-auto p-4 sm:p-8 space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Settings</h1>
        <p className="text-muted-foreground mt-1">API key status and provider configuration</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Shield className="h-5 w-5 text-muted-foreground" />
            API Keys
          </CardTitle>
          <CardDescription>
            API keys are read from environment variables. They are never exposed to the browser.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {loading && (
            <div className="space-y-3">
              {[1,2,3].map(i => (
                <div key={i} className="animate-pulse h-16 bg-muted rounded-lg" />
              ))}
            </div>
          )}
          {data?.keys.map((key) => (
            <div key={key.name} className="flex items-start justify-between gap-4 p-3 rounded-lg border">
              <div className="space-y-0.5 min-w-0">
                <div className="flex items-center gap-2">
                  <code className="text-xs bg-muted px-1.5 py-0.5 rounded font-mono">{key.name}</code>
                  {key.configured ? (
                    <span className="text-xs text-green-600 font-medium">Configured</span>
                  ) : (
                    <span className="text-xs text-gray-400">Not set</span>
                  )}
                </div>
                <p className="text-sm font-medium">{key.label}</p>
                <p className="text-xs text-muted-foreground">{key.hint}</p>
              </div>
              {key.configured ? (
                <CheckCircle2 className="h-5 w-5 text-green-500 shrink-0 mt-1" />
              ) : (
                <XCircle className="h-5 w-5 text-gray-300 shrink-0 mt-1" />
              )}
            </div>
          ))}

          <div className="flex items-start gap-2 rounded-lg bg-blue-50 border border-blue-100 p-3 text-xs text-blue-700">
            <Info className="h-4 w-4 mt-0.5 shrink-0" />
            <span>
              Copy <code className="font-mono bg-blue-100 px-1 rounded">.env.example</code> to <code className="font-mono bg-blue-100 px-1 rounded">.env</code> and fill in your API keys. Keys are server-side only and never sent to the client.
            </span>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Active Providers</CardTitle>
          <CardDescription>
            Which data providers are currently active for searches.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-3">
          {loading && (
            <div className="space-y-3">
              {[1,2,3,4].map(i => (
                <div key={i} className="animate-pulse h-12 bg-muted rounded-lg" />
              ))}
            </div>
          )}
          {data?.providers.map((p) => (
            <div key={p.name} className="flex items-center justify-between p-3 rounded-lg border">
              <div className="flex items-center gap-3">
                <Badge variant={p.platform === "META" ? "meta" : p.platform === "TIKTOK" ? "tiktok" : "secondary"}>
                  {p.platform}
                </Badge>
                <code className="text-sm font-mono">{p.name}</code>
              </div>
              {p.available ? (
                <span className="inline-flex items-center gap-1.5 text-xs text-green-600 font-medium">
                  <CheckCircle2 className="h-4 w-4" />
                  Active
                </span>
              ) : (
                <span className="inline-flex items-center gap-1.5 text-xs text-gray-400">
                  <XCircle className="h-4 w-4" />
                  Inactive
                </span>
              )}
            </div>
          ))}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>API Provider Links</CardTitle>
        </CardHeader>
        <CardContent className="space-y-2">
          {[
            { label: "Meta Ad Library API", href: "https://developers.facebook.com/docs/graph-api/reference/ads_archive/" },
            { label: "TikTok Commercial Content API", href: "https://developers.tiktok.com/products/commercial-content-api/" },
          ].map((link) => (
            <a
              key={link.href}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between p-3 rounded-lg border hover:bg-accent transition-colors"
            >
              <span className="text-sm">{link.label}</span>
              <ExternalLink className="h-4 w-4 text-muted-foreground" />
            </a>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}
