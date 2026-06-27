import { AdDataProvider, NormalizedAd, SearchAdsInput, ProviderError } from "./types";

// TODO: Replace placeholder with real Meta Ad Library API endpoint
// Official docs: https://developers.facebook.com/docs/graph-api/reference/ads_archive/
const META_API_BASE = "https://graph.facebook.com/v19.0";

// TODO: Map these Meta API fields when the endpoint is connected:
// - id -> externalAdId
// - page_name -> advertiserName
// - page_id -> advertiserId
// - ad_creative_body -> body
// - ad_snapshot_url -> snapshotUrl
// - ad_delivery_start_time -> firstShownDate
// - ad_delivery_stop_time -> lastShownDate
// - impressions -> impressions (object with lower_bound, upper_bound)
// - reach -> reach (object with lower_bound, upper_bound)
// - spend -> spend (object with lower_bound, upper_bound, currency)
// - publisher_platforms -> publisherPlatforms
// - delivery_by_region -> countryCode targeting breakdown
// Note: Not all fields are available for all countries due to Meta policy.

interface MetaAdLibraryResponse {
  data: MetaAdRaw[];
  paging?: { cursors: { after: string }; next?: string };
}

interface MetaAdRaw {
  id: string;
  page_name: string;
  page_id: string;
  ad_creative_body?: string;
  ad_creative_link_title?: string;
  ad_snapshot_url?: string;
  ad_delivery_start_time?: string;
  ad_delivery_stop_time?: string;
  currency?: string;
  publisher_platforms?: string[];
  // TODO: impressions, reach, spend are returned as objects with bounds
  // and are only available for ads in certain regions (EU, US limited)
  impressions?: { lower_bound: string; upper_bound: string };
  reach?: { lower_bound: string; upper_bound: string };
  spend?: { lower_bound: string; upper_bound: string; currency: string };
}

export class MetaOfficialProvider implements AdDataProvider {
  name = "MetaOfficialProvider";
  platform = "META" as const;
  private accessToken: string | null;

  constructor() {
    this.accessToken = process.env.META_ACCESS_TOKEN ?? null;
  }

  isAvailable(): boolean {
    return !!this.accessToken;
  }

  async searchAds(input: SearchAdsInput): Promise<NormalizedAd[]> {
    if (!this.accessToken) {
      throw new Error(
        "META_ACCESS_TOKEN is not configured. Add it to your .env file to enable Meta Ad Library searches."
      );
    }

    if (input.platform !== "META" && input.platform !== "ALL") {
      return [];
    }

    // TODO: Connect real Meta Ad Library API
    // The Ad Library API requires:
    // - A verified developer account
    // - Access granted via: https://www.facebook.com/ads/library/api/
    // - Fields requested must comply with platform data policies
    //
    // Example request (uncomment and adapt when ready):
    //
    // const params = new URLSearchParams({
    //   access_token: this.accessToken,
    //   search_terms: input.keyword,
    //   ad_type: "ALL",
    //   ad_reached_countries: `["${input.countryCode}"]`,
    //   ad_active_status: input.status === "ALL" ? "ALL" : input.status,
    //   fields: [
    //     "id",
    //     "page_name",
    //     "page_id",
    //     "ad_creative_body",
    //     "ad_creative_link_title",
    //     "ad_snapshot_url",
    //     "ad_delivery_start_time",
    //     "ad_delivery_stop_time",
    //     "publisher_platforms",
    //     "impressions",
    //     "reach",
    //     "spend",
    //   ].join(","),
    //   limit: String(input.limit ?? 30),
    // });
    //
    // const response = await fetch(`${META_API_BASE}/ads_archive?${params}`);
    // const json: MetaAdLibraryResponse = await response.json();
    // return json.data.map(this.normalize.bind(this));

    // Placeholder: return empty until API is wired up
    return [];
  }

  private normalize(raw: MetaAdRaw, countryCode: string): NormalizedAd {
    const reach = raw.reach
      ? `${raw.reach.lower_bound}-${raw.reach.upper_bound}`
      : null;
    const impressions = raw.impressions
      ? `${raw.impressions.lower_bound}-${raw.impressions.upper_bound}`
      : null;
    const spend = raw.spend
      ? `${raw.spend.lower_bound}-${raw.spend.upper_bound} ${raw.spend.currency ?? ""}`
      : null;

    return {
      id: `meta-${raw.id}`,
      platform: "META",
      externalAdId: raw.id,
      advertiserName: raw.page_name ?? "Unknown",
      advertiserId: raw.page_id ?? null,
      advertiserUrl: raw.page_id
        ? `https://www.facebook.com/${raw.page_id}`
        : null,
      title: raw.ad_creative_link_title ?? null,
      body: raw.ad_creative_body ?? null,
      creativeType: null, // TODO: derive from creative type field
      imageUrl: null, // TODO: extract from creative assets
      videoUrl: null, // TODO: extract from creative assets
      snapshotUrl: raw.ad_snapshot_url ?? null,
      landingUrl: null, // TODO: extract from creative link url
      callToAction: null, // TODO: extract from creative call_to_action
      firstShownDate: raw.ad_delivery_start_time ?? null,
      lastShownDate: raw.ad_delivery_stop_time ?? null,
      status: raw.ad_delivery_stop_time ? "INACTIVE" : "ACTIVE",
      countryCode,
      publisherPlatforms: raw.publisher_platforms ?? null,
      reach,
      impressions,
      views: null, // Not provided by Meta Ad Library
      spend,
      likes: null, // Not provided by Meta Ad Library API
      comments: null, // Not provided by Meta Ad Library API
      shares: null, // Not provided by Meta Ad Library API
      engagementRate: null, // Not provided by Meta Ad Library API
      rawData: raw as unknown as Record<string, unknown>,
      dataSource: "Meta Ad Library API (Official)",
      dataConfidence: "OFFICIAL",
    };
  }
}
