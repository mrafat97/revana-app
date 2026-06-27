import { AdDataProvider, NormalizedAd, SearchAdsInput } from "./types";

// TODO: Replace placeholder with real TikTok Commercial Content API endpoint
// Official docs: https://developers.tiktok.com/products/commercial-content-api/
const TIKTOK_API_BASE = "https://open.tiktokapis.com/v2";

// TODO: Map these TikTok API fields when the endpoint is connected:
// - ad_id -> externalAdId
// - advertiser_name -> advertiserName
// - advertiser_id -> advertiserId
// - video_info.cover -> imageUrl (thumbnail)
// - video_info.play_url -> videoUrl
// - first_shown_date -> firstShownDate
// - last_shown_date -> lastShownDate
// - reach -> Not available from TikTok Commercial Content API (as of 2024)
// - views -> Not available from TikTok Commercial Content API
// - impressions -> Not available from TikTok Commercial Content API
// - spend -> Not available from TikTok Commercial Content API
// Note: TikTok's API has strict access requirements and not all fields
// are accessible in all regions. The API is only available to approved partners.

interface TikTokAdSearchResponse {
  code: number;
  message: string;
  data: {
    ads: TikTokAdRaw[];
    pagination: { total_count: number; cursor: number; has_more: boolean };
  };
}

interface TikTokAdRaw {
  id: string;
  advertiser_name: string;
  advertiser_id: string;
  brand_name?: string;
  ad_title?: string;
  ad_text?: string;
  cta?: string;
  first_shown_date?: string;
  last_shown_date?: string;
  status?: string;
  countries?: string[];
  video_info?: {
    cover?: string;
    play_url?: string;
    duration?: number;
  };
  landing_page_url?: string;
}

export class TikTokOfficialProvider implements AdDataProvider {
  name = "TikTokOfficialProvider";
  platform = "TIKTOK" as const;
  private accessToken: string | null;

  constructor() {
    this.accessToken = process.env.TIKTOK_ACCESS_TOKEN ?? null;
  }

  isAvailable(): boolean {
    return !!this.accessToken;
  }

  async searchAds(input: SearchAdsInput): Promise<NormalizedAd[]> {
    if (!this.accessToken) {
      throw new Error(
        "TIKTOK_ACCESS_TOKEN is not configured. Add it to your .env file to enable TikTok Commercial Content API searches."
      );
    }

    if (input.platform !== "TIKTOK" && input.platform !== "ALL") {
      return [];
    }

    // TODO: Connect real TikTok Commercial Content API
    // Access requires:
    // - Approved TikTok developer account
    // - Commercial Content API access (separate application required)
    // - OAuth2 access token with correct scopes
    //
    // Example request (uncomment and adapt when ready):
    //
    // const response = await fetch(`${TIKTOK_API_BASE}/research/adlib/ad/search/`, {
    //   method: "POST",
    //   headers: {
    //     "Content-Type": "application/json",
    //     Authorization: `Bearer ${this.accessToken}`,
    //   },
    //   body: JSON.stringify({
    //     filters: {
    //       keyword: input.keyword,
    //       ad_published_date_range: {
    //         min_date: input.dateMin,
    //         max_date: input.dateMax,
    //       },
    //       countries: [input.countryCode],
    //       ad_status: input.status === "ALL" ? undefined : input.status,
    //     },
    //     page_size: input.limit ?? 30,
    //     fields: ["id", "advertiser_name", "advertiser_id", "ad_title", "ad_text",
    //              "first_shown_date", "last_shown_date", "cta", "video_info",
    //              "landing_page_url", "countries"],
    //   }),
    // });
    //
    // const json: TikTokAdSearchResponse = await response.json();
    // if (json.code !== 0) throw new Error(`TikTok API error: ${json.message}`);
    // return json.data.ads.map((ad) => this.normalize(ad, input.countryCode));

    // Placeholder: return empty until API is wired up
    return [];
  }

  private normalize(raw: TikTokAdRaw, countryCode: string): NormalizedAd {
    return {
      id: `tiktok-${raw.id}`,
      platform: "TIKTOK",
      externalAdId: raw.id,
      advertiserName: raw.advertiser_name ?? raw.brand_name ?? "Unknown",
      advertiserId: raw.advertiser_id ?? null,
      advertiserUrl: null, // TODO: construct from advertiser_id if profile URL is available
      title: raw.ad_title ?? null,
      body: raw.ad_text ?? null,
      creativeType: "VIDEO", // TikTok is primarily video
      imageUrl: raw.video_info?.cover ?? null,
      videoUrl: raw.video_info?.play_url ?? null,
      snapshotUrl: null, // TODO: TikTok does not expose a public snapshot URL
      landingUrl: raw.landing_page_url ?? null,
      callToAction: raw.cta ?? null,
      firstShownDate: raw.first_shown_date ?? null,
      lastShownDate: raw.last_shown_date ?? null,
      status: raw.last_shown_date ? "INACTIVE" : "ACTIVE",
      countryCode,
      publisherPlatforms: ["tiktok"],
      // These metrics are NOT available from the TikTok Commercial Content API
      reach: null,
      impressions: null,
      views: null,
      spend: null,
      likes: null,
      comments: null,
      shares: null,
      engagementRate: null,
      rawData: raw as unknown as Record<string, unknown>,
      dataSource: "TikTok Commercial Content API (Official)",
      dataConfidence: "OFFICIAL",
    };
  }
}
