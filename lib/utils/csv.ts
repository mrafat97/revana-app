import { NormalizedAd } from "@/lib/providers/types";
import { calculateAdSignal } from "./signal";

const NA = "Not available from this source";

function esc(val: unknown): string {
  if (val === null || val === undefined) return NA;
  const str = String(val);
  if (str.includes(",") || str.includes('"') || str.includes("\n")) {
    return `"${str.replace(/"/g, '""')}"`;
  }
  return str;
}

export function adsToCSV(ads: NormalizedAd[]): string {
  const headers = [
    "Platform",
    "Advertiser Name",
    "Advertiser ID",
    "Advertiser URL",
    "Ad Title",
    "Ad Body",
    "Creative Type",
    "Image URL",
    "Video URL",
    "Snapshot URL",
    "Landing URL",
    "Call to Action",
    "First Shown Date",
    "Last Shown Date",
    "Status",
    "Country Code",
    "Publisher Platforms",
    "Reach",
    "Impressions",
    "Views",
    "Spend",
    "Likes",
    "Comments",
    "Shares",
    "Engagement Rate",
    "Data Source",
    "Data Confidence",
    "Signal Strength",
    "Running Days",
    "Signal Why",
    "External Ad ID",
  ];

  const rows = ads.map((ad) => {
    const signal = calculateAdSignal(ad);
    return [
      esc(ad.platform),
      esc(ad.advertiserName),
      esc(ad.advertiserId),
      esc(ad.advertiserUrl),
      esc(ad.title),
      esc(ad.body),
      esc(ad.creativeType),
      esc(ad.imageUrl),
      esc(ad.videoUrl),
      esc(ad.snapshotUrl),
      esc(ad.landingUrl),
      esc(ad.callToAction),
      esc(ad.firstShownDate),
      esc(ad.lastShownDate),
      esc(ad.status),
      esc(ad.countryCode),
      esc(ad.publisherPlatforms?.join(";") ?? null),
      esc(ad.reach),
      esc(ad.impressions),
      esc(ad.views),
      esc(ad.spend),
      esc(ad.likes),
      esc(ad.comments),
      esc(ad.shares),
      esc(ad.engagementRate),
      esc(ad.dataSource),
      esc(ad.dataConfidence),
      esc(signal.label),
      esc(signal.runningDays),
      esc(signal.why),
      esc(ad.externalAdId),
    ].join(",");
  });

  return [headers.join(","), ...rows].join("\n");
}
