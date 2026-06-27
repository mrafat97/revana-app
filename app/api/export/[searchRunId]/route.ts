import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { adsToCSV } from "@/lib/utils/csv";
import { NormalizedAd } from "@/lib/providers/types";

export async function GET(
  _req: NextRequest,
  { params }: { params: Promise<{ searchRunId: string }> }
) {
  const { searchRunId } = await params;

  try {
    const run = await prisma.userSearchRun.findUnique({
      where: { id: searchRunId },
      include: { ads: true },
    });

    if (!run) {
      return NextResponse.json({ error: "Search run not found" }, { status: 404 });
    }

    const ads: NormalizedAd[] = run.ads.map((ad) => ({
      id: ad.id,
      platform: ad.platform as NormalizedAd["platform"],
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
      firstShownDate: ad.firstShownDate?.toISOString() ?? null,
      lastShownDate: ad.lastShownDate?.toISOString() ?? null,
      status: ad.status as "ACTIVE" | "INACTIVE",
      countryCode: ad.countryCode,
      publisherPlatforms: (ad.publisherPlatforms as string[] | null),
      reach: ad.reach,
      impressions: ad.impressions,
      views: ad.views,
      spend: ad.spend,
      likes: ad.likes,
      comments: ad.comments,
      shares: ad.shares,
      engagementRate: ad.engagementRate,
      rawData: (ad.rawData as Record<string, unknown>) ?? {},
      dataSource: ad.dataSource,
      dataConfidence: ad.dataConfidence as NormalizedAd["dataConfidence"],
    }));

    const csv = adsToCSV(ads);
    const filename = `ads-${run.keyword.replace(/\s+/g, "-")}-${run.countryCode}-${run.id.slice(0, 8)}.csv`;

    return new NextResponse(csv, {
      headers: {
        "Content-Type": "text/csv; charset=utf-8",
        "Content-Disposition": `attachment; filename="${filename}"`,
      },
    });
  } catch (err) {
    console.error("Export error:", err);
    return NextResponse.json({ error: "Export failed" }, { status: 500 });
  }
}
