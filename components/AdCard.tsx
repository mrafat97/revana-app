"use client";
import React, { useState } from "react";
import { NormalizedAd } from "@/lib/providers/types";
import { calculateAdSignal, SIGNAL_COLORS } from "@/lib/utils/signal";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import {
  ExternalLink,
  ChevronDown,
  ChevronUp,
  Calendar,
  Globe,
  TrendingUp,
  Eye,
  Heart,
  MessageCircle,
  Share2,
  DollarSign,
  Image as ImageIcon,
  Video,
  Info,
} from "lucide-react";
import { format, parseISO } from "date-fns";

const NA = "Not available from this source";

function MetricBadge({ label, value }: { label: string; value: string | number | null | undefined }) {
  const isNA = value === null || value === undefined;
  return (
    <div className="flex flex-col gap-0.5">
      <span className="text-[10px] uppercase tracking-wide text-muted-foreground">{label}</span>
      {isNA ? (
        <span className="text-xs text-gray-400 italic">{NA}</span>
      ) : (
        <span className="text-sm font-semibold">{String(value)}</span>
      )}
    </div>
  );
}

function formatDate(dateStr: string | null): string {
  if (!dateStr) return "Unknown";
  try {
    return format(parseISO(dateStr), "MMM d, yyyy");
  } catch {
    return dateStr;
  }
}

interface AdCardProps {
  ad: NormalizedAd;
}

export function AdCard({ ad }: AdCardProps) {
  const [expanded, setExpanded] = useState(false);
  const signal = calculateAdSignal(ad);

  const platformLabel = ad.platform === "META" ? "Meta" : "TikTok";
  const platformVariant = ad.platform === "META" ? "meta" : "tiktok";

  return (
    <Card className="overflow-hidden transition-shadow hover:shadow-md">
      {/* Header */}
      <div className="flex items-start justify-between gap-3 p-4 pb-3">
        <div className="flex flex-wrap items-center gap-2 min-w-0">
          <Badge variant={platformVariant}>{platformLabel}</Badge>
          <Badge variant={ad.status === "ACTIVE" ? "active" : "inactive"}>
            {ad.status === "ACTIVE" ? "Active" : "Inactive"}
          </Badge>
          {ad.callToAction && (
            <Badge variant="outline" className="text-xs">{ad.callToAction.replace(/_/g, " ")}</Badge>
          )}
        </div>
        <div className={`shrink-0 rounded-full border px-2.5 py-0.5 text-xs font-semibold ${SIGNAL_COLORS[signal.strength]}`}>
          {signal.label}
        </div>
      </div>

      <CardContent className="space-y-4 pt-0 pb-4 px-4">
        {/* Advertiser */}
        <div className="flex items-center gap-2">
          <div className="h-8 w-8 rounded-full bg-gradient-to-br from-indigo-400 to-purple-500 flex items-center justify-center text-white text-xs font-bold shrink-0">
            {ad.advertiserName.charAt(0)}
          </div>
          <div className="min-w-0">
            <p className="font-semibold text-sm truncate">{ad.advertiserName}</p>
            {ad.advertiserUrl && (
              <a href={ad.advertiserUrl} target="_blank" rel="noopener noreferrer"
                className="text-xs text-blue-500 hover:underline flex items-center gap-1">
                View page <ExternalLink className="h-3 w-3" />
              </a>
            )}
          </div>
        </div>

        {/* Creative Preview */}
        {(ad.imageUrl || ad.videoUrl) && (
          <div className="rounded-lg overflow-hidden bg-gray-100 border max-h-48 flex items-center justify-center">
            {ad.imageUrl ? (
              <img src={ad.imageUrl} alt="Ad creative" className="w-full object-cover max-h-48" />
            ) : ad.videoUrl ? (
              <div className="flex flex-col items-center gap-2 p-8 text-gray-400">
                <Video className="h-10 w-10" />
                <span className="text-xs">Video creative</span>
              </div>
            ) : null}
          </div>
        )}

        {/* Ad Content */}
        {ad.title && <p className="font-semibold text-sm">{ad.title}</p>}
        {ad.body && (
          <p className={`text-sm text-muted-foreground leading-relaxed ${!expanded ? "line-clamp-3" : ""}`}>
            {ad.body}
          </p>
        )}

        {/* Links */}
        <div className="flex flex-wrap gap-2">
          {ad.landingUrl && (
            <a href={ad.landingUrl} target="_blank" rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-xs text-blue-500 hover:underline">
              <Globe className="h-3 w-3" /> Landing page
            </a>
          )}
          {ad.snapshotUrl && (
            <a href={ad.snapshotUrl} target="_blank" rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-xs text-blue-500 hover:underline">
              <ExternalLink className="h-3 w-3" /> Ad library
            </a>
          )}
        </div>

        {/* Dates & Duration */}
        <div className="grid grid-cols-2 gap-3 text-sm">
          <div className="flex items-center gap-1.5 text-muted-foreground">
            <Calendar className="h-3.5 w-3.5 shrink-0" />
            <span className="text-xs">First seen: <span className="text-foreground font-medium">{formatDate(ad.firstShownDate)}</span></span>
          </div>
          <div className="flex items-center gap-1.5 text-muted-foreground">
            <Calendar className="h-3.5 w-3.5 shrink-0" />
            <span className="text-xs">Last seen: <span className="text-foreground font-medium">{ad.lastShownDate ? formatDate(ad.lastShownDate) : "Still running"}</span></span>
          </div>
        </div>

        {/* Quick metrics */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 p-3 bg-muted/40 rounded-lg">
          <MetricBadge label="Reach" value={ad.reach} />
          <MetricBadge label="Impressions" value={ad.impressions} />
          <MetricBadge label="Views" value={ad.views} />
          <MetricBadge label="Spend" value={ad.spend} />
        </div>

        {expanded && (
          <>
            <div className="grid grid-cols-3 gap-3 p-3 bg-muted/40 rounded-lg">
              <MetricBadge label="Likes" value={ad.likes} />
              <MetricBadge label="Comments" value={ad.comments} />
              <MetricBadge label="Shares" value={ad.shares} />
            </div>

            <div className="grid grid-cols-2 gap-3 text-sm">
              <div>
                <span className="text-xs text-muted-foreground">Country targeting</span>
                <p className="text-sm font-medium">{ad.countryCode}</p>
              </div>
              {ad.publisherPlatforms && ad.publisherPlatforms.length > 0 && (
                <div>
                  <span className="text-xs text-muted-foreground">Placements</span>
                  <p className="text-sm font-medium">{ad.publisherPlatforms.join(", ")}</p>
                </div>
              )}
              {ad.creativeType && (
                <div>
                  <span className="text-xs text-muted-foreground">Creative type</span>
                  <div className="flex items-center gap-1">
                    {ad.creativeType === "IMAGE" ? <ImageIcon className="h-3.5 w-3.5" /> : <Video className="h-3.5 w-3.5" />}
                    <p className="text-sm font-medium capitalize">{ad.creativeType.toLowerCase()}</p>
                  </div>
                </div>
              )}
              <div>
                <span className="text-xs text-muted-foreground">Data source</span>
                <p className="text-sm font-medium">{ad.dataSource}</p>
              </div>
            </div>
          </>
        )}

        <Separator />

        {/* Intelligence Report */}
        <div className="rounded-lg border border-dashed bg-gradient-to-br from-slate-50 to-blue-50 p-3 space-y-2">
          <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-700">
            <TrendingUp className="h-3.5 w-3.5" />
            Intelligence Report
          </div>
          <div className="space-y-1.5 text-xs text-slate-600">
            <p><span className="font-semibold">Running for:</span> {signal.runningDays} day{signal.runningDays === 1 ? "" : "s"}</p>
            <p><span className="font-semibold">Performance signal:</span> {signal.label}</p>
            <p><span className="font-semibold">Why:</span> {signal.why}</p>
            <p className="text-slate-500 italic">{signal.dataConfidenceNote}</p>
          </div>
        </div>

        {/* Expand/Collapse */}
        <Button
          variant="ghost"
          size="sm"
          className="w-full text-xs text-muted-foreground"
          onClick={() => setExpanded(!expanded)}
        >
          {expanded ? (
            <><ChevronUp className="h-3.5 w-3.5 mr-1" /> Show less</>
          ) : (
            <><ChevronDown className="h-3.5 w-3.5 mr-1" /> Show more details</>
          )}
        </Button>
      </CardContent>
    </Card>
  );
}
