import { NextResponse } from "next/server";
import { getProviderStatus } from "@/lib/providers/registry";

export async function GET() {
  const providers = getProviderStatus();

  // Never expose actual token values — only show if configured
  const keys = [
    {
      name: "META_ACCESS_TOKEN",
      label: "Meta Ad Library Access Token",
      configured: !!process.env.META_ACCESS_TOKEN,
      hint: "Required for Meta Official Provider. Apply at developers.facebook.com",
    },
    {
      name: "TIKTOK_ACCESS_TOKEN",
      label: "TikTok Commercial Content API Token",
      configured: !!process.env.TIKTOK_ACCESS_TOKEN,
      hint: "Required for TikTok Official Provider. Apply at developers.tiktok.com",
    },
    {
      name: "USE_MOCK_PROVIDERS",
      label: "Use Mock Providers (dev mode)",
      configured: process.env.USE_MOCK_PROVIDERS === "true",
      hint: "Set to 'true' to force mock data even in production",
    },
  ];

  return NextResponse.json({ keys, providers });
}
