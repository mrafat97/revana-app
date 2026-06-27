import { prisma } from "@/lib/db";
import { notFound } from "next/navigation";
import { NormalizedAd } from "@/lib/providers/types";
import { ResultsPanel } from "@/components/ResultsPanel";
import { SavedSearchesSidebar } from "@/components/SavedSearchesSidebar";
import { Badge } from "@/components/ui/badge";
import { format } from "date-fns";
import { ArrowLeft, Calendar } from "lucide-react";
import Link from "next/link";
import { COUNTRIES } from "@/lib/validations";

export default async function SavedSearchPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;

  const run = await prisma.userSearchRun.findUnique({
    where: { id },
    include: { ads: true },
  });

  if (!run) notFound();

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
    publisherPlatforms: ad.publisherPlatforms as string[] | null,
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

  const countryName = COUNTRIES.find((c) => c.code === run.countryCode)?.name ?? run.countryCode;

  return (
    <div className="max-w-screen-2xl mx-auto flex h-full">
      <aside className="hidden lg:flex w-64 xl:w-72 shrink-0 border-r flex-col h-[calc(100vh-56px)] sticky top-14 overflow-hidden">
        <SavedSearchesSidebar />
      </aside>
      <div className="flex-1 min-w-0 p-4 sm:p-6 space-y-6">
        {/* Back + Title */}
        <div className="space-y-3">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to search
          </Link>
          <div className="flex flex-wrap items-center gap-3">
            <h1 className="text-2xl font-bold">&ldquo;{run.keyword}&rdquo;</h1>
            <Badge variant="outline">{run.countryCode} — {countryName}</Badge>
            <Badge variant={run.platform === "META" ? "meta" : run.platform === "TIKTOK" ? "tiktok" : "secondary"}>
              {run.platform}
            </Badge>
            <Badge variant={run.status === "ACTIVE" ? "active" : "outline"}>{run.status}</Badge>
          </div>
          <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
            <Calendar className="h-4 w-4" />
            Saved on {format(run.createdAt, "MMMM d, yyyy 'at' HH:mm")}
          </div>
        </div>

        <ResultsPanel
          ads={ads}
          errors={[]}
          searchRunId={run.id}
          keyword={run.keyword}
          countryCode={run.countryCode}
          platform={run.platform}
          isLoading={false}
        />
      </div>
    </div>
  );
}
