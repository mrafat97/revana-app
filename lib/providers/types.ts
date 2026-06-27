export type Platform = "META" | "TIKTOK" | "ALL" | "OTHER";
export type AdStatus = "ACTIVE" | "INACTIVE" | "ALL";
export type DataConfidence = "OFFICIAL" | "ESTIMATED" | "THIRD_PARTY" | "UNKNOWN";

export interface SearchAdsInput {
  keyword: string;
  countryCode: string;
  platform: Platform;
  status: AdStatus;
  dateMin?: string;
  dateMax?: string;
  limit?: number;
}

export interface NormalizedAd {
  id: string;
  platform: Exclude<Platform, "ALL">;
  externalAdId: string;
  advertiserName: string;
  advertiserId: string | null;
  advertiserUrl: string | null;
  title: string | null;
  body: string | null;
  creativeType: string | null;
  imageUrl: string | null;
  videoUrl: string | null;
  snapshotUrl: string | null;
  landingUrl: string | null;
  callToAction: string | null;
  firstShownDate: string | null;
  lastShownDate: string | null;
  status: "ACTIVE" | "INACTIVE";
  countryCode: string;
  publisherPlatforms: string[] | null;
  reach: string | null;
  impressions: string | null;
  views: string | null;
  spend: string | null;
  likes: number | null;
  comments: number | null;
  shares: number | null;
  engagementRate: number | null;
  rawData: Record<string, unknown>;
  dataSource: string;
  dataConfidence: DataConfidence;
}

export interface ProviderError {
  providerName: string;
  platform: Platform;
  message: string;
  code: string;
}

export interface SearchResult {
  ads: NormalizedAd[];
  errors: ProviderError[];
}

export interface AdDataProvider {
  name: string;
  platform: Exclude<Platform, "ALL">;
  searchAds(input: SearchAdsInput): Promise<NormalizedAd[]>;
  isAvailable(): boolean;
}
