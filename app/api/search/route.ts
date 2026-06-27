import { NextRequest, NextResponse } from "next/server";
import { searchSchema } from "@/lib/validations";
import { runSearch } from "@/lib/providers/registry";
import { prisma } from "@/lib/db";

// Simple in-memory rate limiter (per IP, max 10 req/min)
const rateMap = new Map<string, { count: number; resetAt: number }>();

function checkRateLimit(ip: string): boolean {
  const now = Date.now();
  const entry = rateMap.get(ip);
  if (!entry || now > entry.resetAt) {
    rateMap.set(ip, { count: 1, resetAt: now + 60_000 });
    return true;
  }
  if (entry.count >= 10) return false;
  entry.count++;
  return true;
}

export async function POST(req: NextRequest) {
  const ip = req.headers.get("x-forwarded-for") ?? "unknown";
  if (!checkRateLimit(ip)) {
    return NextResponse.json({ error: "Too many requests. Please wait a minute." }, { status: 429 });
  }

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 });
  }

  const parsed = searchSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Validation failed", details: parsed.error.flatten() }, { status: 422 });
  }

  const input = parsed.data;

  try {
    const { ads, errors } = await runSearch(input);

    // Persist search run and ads
    let searchRunId: string | null = null;
    try {
      const run = await prisma.userSearchRun.create({
        data: {
          keyword: input.keyword,
          countryCode: input.countryCode,
          platform: input.platform,
          status: input.status,
          dateMin: input.dateMin ?? null,
          dateMax: input.dateMax ?? null,
          totalFound: ads.length,
          ads: {
            create: ads.map((ad) => ({
              platform: ad.platform,
              externalAdId: ad.externalAdId,
              advertiserName: ad.advertiserName,
              advertiserId: ad.advertiserId,
              advertiserUrl: ad.advertiserUrl,
              title: ad.title,
              body: ad.body,
              creativeType: ad.creativeType,
              imageUrl: ad.imageUrl,
              videoUrl: ad.videoUrl,
              snapshotUrl: ad.snapshotUrl,
              landingUrl: ad.landingUrl,
              callToAction: ad.callToAction,
              firstShownDate: ad.firstShownDate ? new Date(ad.firstShownDate) : null,
              lastShownDate: ad.lastShownDate ? new Date(ad.lastShownDate) : null,
              status: ad.status,
              countryCode: ad.countryCode,
              publisherPlatforms: ad.publisherPlatforms ?? undefined,
              reach: ad.reach,
              impressions: ad.impressions,
              views: ad.views,
              spend: ad.spend,
              likes: ad.likes,
              comments: ad.comments,
              shares: ad.shares,
              engagementRate: ad.engagementRate,
              rawData: ad.rawData as object,
              dataSource: ad.dataSource,
              dataConfidence: ad.dataConfidence,
            })),
          },
        },
      });
      searchRunId = run.id;
    } catch (dbErr) {
      // DB errors should not block the response; log and continue
      console.error("Failed to persist search run:", dbErr);
    }

    return NextResponse.json({ ads, errors, searchRunId });
  } catch (err) {
    console.error("Search error:", err);
    return NextResponse.json(
      { error: "Search failed", message: err instanceof Error ? err.message : "Unknown error" },
      { status: 500 }
    );
  }
}
