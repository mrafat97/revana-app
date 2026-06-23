"use client";
import React from "react";
import { NormalizedAd } from "@/lib/providers/types";
import { AdCard } from "./AdCard";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Skeleton } from "./ui/skeleton";
import { Card, CardContent } from "./ui/card";
import { ProviderError } from "@/lib/providers/types";
import {
  Download,
  AlertTriangle,
  SearchX,
  Globe,
  LayoutGrid,
} from "lucide-react";
import { COUNTRIES } from "@/lib/validations";

interface ResultsPanelProps {
  ads: NormalizedAd[];
  errors: ProviderError[];
  searchRunId: string | null;
  keyword: string;
  countryCode: string;
  platform: string;
  isLoading: boolean;
}

function SkeletonCard() {
  return (
    <div className="rounded-xl border bg-card p-4 space-y-3 shadow-sm">
      <div className="flex gap-2">
        <Skeleton className="h-5 w-16" />
        <Skeleton className="h-5 w-14" />
      </div>
      <div className="flex items-center gap-2">
        <Skeleton className="h-8 w-8 rounded-full" />
        <Skeleton className="h-4 w-40" />
      </div>
      <Skeleton className="h-32 w-full rounded-lg" />
      <Skeleton className="h-4 w-full" />
      <Skeleton className="h-4 w-3/4" />
      <div className="grid grid-cols-4 gap-2">
        {[1,2,3,4].map(i => <Skeleton key={i} className="h-10" />)}
      </div>
    </div>
  );
}

export function ResultsPanel({
  ads,
  errors,
  searchRunId,
  keyword,
  countryCode,
  platform,
  isLoading,
}: ResultsPanelProps) {
  const metaAds = ads.filter((a) => a.platform === "META");
  const tiktokAds = ads.filter((a) => a.platform === "TIKTOK");
  const activeAds = ads.filter((a) => a.status === "ACTIVE");
  const countryName = COUNTRIES.find((c) => c.code === countryCode)?.name ?? countryCode;

  if (isLoading) {
    return (
      <div className="space-y-6">
        <div className="flex gap-3">
          {[1,2,3,4].map(i => <Skeleton key={i} className="h-16 w-32 rounded-xl" />)}
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {[1,2,3,4,5,6].map(i => <SkeletonCard key={i} />)}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Summary stats */}
      {ads.length > 0 && (
        <div className="flex flex-wrap gap-3">
          <div className="rounded-xl border bg-card p-3 flex flex-col items-center min-w-[80px]">
            <span className="text-2xl font-bold">{ads.length}</span>
            <span className="text-xs text-muted-foreground">Total ads</span>
          </div>
          <div className="rounded-xl border bg-green-50 border-green-200 p-3 flex flex-col items-center min-w-[80px]">
            <span className="text-2xl font-bold text-green-700">{activeAds.length}</span>
            <span className="text-xs text-green-600">Active</span>
          </div>
          {metaAds.length > 0 && (
            <div className="rounded-xl border bg-blue-50 border-blue-200 p-3 flex flex-col items-center min-w-[80px]">
              <span className="text-2xl font-bold text-blue-700">{metaAds.length}</span>
              <span className="text-xs text-blue-600">Meta</span>
            </div>
          )}
          {tiktokAds.length > 0 && (
            <div className="rounded-xl border bg-gray-900 border-gray-700 p-3 flex flex-col items-center min-w-[80px]">
              <span className="text-2xl font-bold text-white">{tiktokAds.length}</span>
              <span className="text-xs text-gray-300">TikTok</span>
            </div>
          )}
          <div className="rounded-xl border bg-card p-3 flex flex-col items-center min-w-[80px]">
            <Globe className="h-4 w-4 text-muted-foreground mb-0.5" />
            <span className="text-xs font-semibold">{countryCode}</span>
            <span className="text-xs text-muted-foreground">{countryName}</span>
          </div>

          {/* Export button */}
          {searchRunId && (
            <div className="ml-auto">
              <Button variant="outline" size="sm" asChild>
                <a href={`/api/export/${searchRunId}`} download={`ads-${keyword}-${countryCode}.csv`}>
                  <Download className="h-4 w-4 mr-1" />
                  Export CSV
                </a>
              </Button>
            </div>
          )}
        </div>
      )}

      {/* Provider errors */}
      {errors.length > 0 && (
        <div className="space-y-2">
          {errors.map((err, i) => (
            <div key={i} className="flex items-start gap-2 rounded-lg border border-yellow-200 bg-yellow-50 p-3 text-sm text-yellow-800">
              <AlertTriangle className="h-4 w-4 mt-0.5 shrink-0" />
              <div>
                <span className="font-semibold">{err.providerName}</span>: {err.message}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Empty state */}
      {!isLoading && ads.length === 0 && errors.length === 0 && keyword && (
        <div className="flex flex-col items-center justify-center py-20 text-center">
          <SearchX className="h-16 w-16 text-muted-foreground/40 mb-4" />
          <h3 className="font-semibold text-lg text-muted-foreground">No ads found</h3>
          <p className="text-sm text-muted-foreground mt-1">
            No ads matched &ldquo;{keyword}&rdquo; in {countryName} for {platform === "ALL" ? "all platforms" : platform}.
          </p>
          <p className="text-xs text-muted-foreground mt-2">Try a broader keyword or a different country.</p>
        </div>
      )}

      {/* Ad grid */}
      {ads.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {ads.map((ad) => (
            <AdCard key={ad.id} ad={ad} />
          ))}
        </div>
      )}
    </div>
  );
}
