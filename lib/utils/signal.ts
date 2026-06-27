import { NormalizedAd } from "@/lib/providers/types";
import { differenceInDays, parseISO } from "date-fns";

export type SignalStrength = "VERY_STRONG" | "STRONG" | "TESTING" | "WEAK" | "HISTORICAL";

export interface AdSignal {
  strength: SignalStrength;
  label: string;
  runningDays: number;
  why: string;
  dataConfidenceNote: string;
}

export function calculateAdSignal(ad: NormalizedAd): AdSignal {
  const now = new Date();
  const firstShown = ad.firstShownDate ? parseISO(ad.firstShownDate) : null;
  const lastShown = ad.lastShownDate ? parseISO(ad.lastShownDate) : null;

  const runningDays = firstShown
    ? differenceInDays(ad.status === "ACTIVE" ? now : (lastShown ?? now), firstShown)
    : 0;

  const hasMetrics =
    ad.reach !== null || ad.views !== null || ad.impressions !== null;

  if (ad.status === "INACTIVE") {
    return {
      strength: "HISTORICAL",
      label: "Historical",
      runningDays,
      why: `This ad ran for ${runningDays} days and is no longer active. It may have been a test or a completed campaign.`,
      dataConfidenceNote: getConfidenceNote(ad),
    };
  }

  let strength: SignalStrength;
  let label: string;
  let why: string;

  if (runningDays >= 60) {
    strength = "VERY_STRONG";
    label = "Very strong";
    why = `Running for ${runningDays} days — advertisers rarely keep unprofitable ads live this long. High likelihood of a proven winner.`;
  } else if (runningDays >= 30) {
    strength = "STRONG";
    label = "Strong";
    why = `Running for ${runningDays} days — past the typical testing phase. Likely converting at an acceptable rate.`;
  } else if (runningDays >= 7) {
    strength = "TESTING";
    label = "Testing";
    why = `Running for ${runningDays} days — still in the testing window. Not enough signal to confirm profitability.`;
  } else {
    strength = "WEAK";
    label = "Weak / New test";
    why = `Running for ${runningDays} day${runningDays === 1 ? "" : "s"} — very new. May be a fresh test with no signal yet.`;
  }

  if (hasMetrics && (runningDays >= 30)) {
    why += " Reach/impression data is available, reinforcing the signal.";
  } else if (!hasMetrics) {
    why += " Note: reach and impression data are not available from this source, so signal is based on duration only.";
  }

  return {
    strength,
    label,
    runningDays,
    why,
    dataConfidenceNote: getConfidenceNote(ad),
  };
}

function getConfidenceNote(ad: NormalizedAd): string {
  switch (ad.dataConfidence) {
    case "OFFICIAL":
      return "Data confidence: Official — sourced directly from the platform's ad library API.";
    case "ESTIMATED":
      return "Data confidence: Estimated — some metrics are approximations.";
    case "THIRD_PARTY":
      return "Data confidence: Third-party — data sourced from a non-official provider.";
    default:
      return "Data confidence: Unknown — source not fully verified.";
  }
}

export const SIGNAL_COLORS: Record<SignalStrength, string> = {
  VERY_STRONG: "bg-green-100 text-green-800 border-green-200",
  STRONG: "bg-blue-100 text-blue-800 border-blue-200",
  TESTING: "bg-yellow-100 text-yellow-800 border-yellow-200",
  WEAK: "bg-gray-100 text-gray-600 border-gray-200",
  HISTORICAL: "bg-purple-100 text-purple-800 border-purple-200",
};
