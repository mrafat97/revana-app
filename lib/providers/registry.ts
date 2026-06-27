import { AdDataProvider, NormalizedAd, SearchAdsInput, SearchResult, ProviderError } from "./types";
import { MockMetaProvider, MockTikTokProvider } from "./mock-provider";
import { MetaOfficialProvider } from "./meta-official-provider";
import { TikTokOfficialProvider } from "./tiktok-official-provider";

function getProviders(): AdDataProvider[] {
  const isDev = process.env.NODE_ENV === "development" || process.env.USE_MOCK_PROVIDERS === "true";

  if (isDev) {
    return [new MockMetaProvider(), new MockTikTokProvider()];
  }

  const providers: AdDataProvider[] = [];

  const meta = new MetaOfficialProvider();
  if (meta.isAvailable()) providers.push(meta);

  const tiktok = new TikTokOfficialProvider();
  if (tiktok.isAvailable()) providers.push(tiktok);

  // Fall back to mock if no official providers configured
  if (providers.length === 0) {
    return [new MockMetaProvider(), new MockTikTokProvider()];
  }

  return providers;
}

export async function runSearch(input: SearchAdsInput): Promise<SearchResult> {
  const providers = getProviders();
  const ads: NormalizedAd[] = [];
  const errors: ProviderError[] = [];

  await Promise.allSettled(
    providers.map(async (provider) => {
      try {
        const results = await provider.searchAds(input);
        ads.push(...results);
      } catch (err) {
        errors.push({
          providerName: provider.name,
          platform: provider.platform,
          message: err instanceof Error ? err.message : "Unknown error",
          code: "PROVIDER_ERROR",
        });
      }
    })
  );

  return { ads, errors };
}

export function getProviderStatus(): { name: string; platform: string; available: boolean }[] {
  const meta = new MetaOfficialProvider();
  const tiktok = new TikTokOfficialProvider();
  const isDev = process.env.NODE_ENV === "development" || process.env.USE_MOCK_PROVIDERS === "true";

  return [
    { name: "MockMetaProvider", platform: "META", available: isDev },
    { name: "MockTikTokProvider", platform: "TIKTOK", available: isDev },
    { name: "MetaOfficialProvider", platform: "META", available: meta.isAvailable() },
    { name: "TikTokOfficialProvider", platform: "TIKTOK", available: tiktok.isAvailable() },
  ];
}
