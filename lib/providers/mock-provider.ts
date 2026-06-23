import { AdDataProvider, NormalizedAd, SearchAdsInput } from "./types";
import { addDays, subDays, format } from "date-fns";

const BASE_DATE = new Date("2024-01-01");

function makeDate(daysAgo: number): string {
  return format(subDays(new Date(), daysAgo), "yyyy-MM-dd");
}

const META_ADS: NormalizedAd[] = [
  {
    id: "mock-meta-1",
    platform: "META",
    externalAdId: "23456789012345678",
    advertiserName: "FitLife Supplements",
    advertiserId: "123456789",
    advertiserUrl: "https://www.facebook.com/fitlifesupplements",
    title: "Transform Your Body in 30 Days",
    body: "Our premium protein blend is clinically proven to boost muscle recovery. Thousands of athletes trust FitLife. Get 20% off your first order today — limited time offer!",
    creativeType: "IMAGE",
    imageUrl: "https://placehold.co/1200x628/4F46E5/white?text=FitLife+Supplements",
    videoUrl: null,
    snapshotUrl: "https://www.facebook.com/ads/library/?id=23456789012345678",
    landingUrl: "https://fitlifesupplements.com/shop",
    callToAction: "SHOP_NOW",
    firstShownDate: makeDate(72),
    lastShownDate: null,
    status: "ACTIVE",
    countryCode: "US",
    publisherPlatforms: ["facebook", "instagram"],
    reach: "250000-300000",
    impressions: "1200000-1500000",
    views: null,
    spend: "5000-10000",
    likes: 3420,
    comments: 287,
    shares: 145,
    engagementRate: 0.038,
    rawData: { source: "mock", version: "1.0" },
    dataSource: "MockProvider",
    dataConfidence: "UNKNOWN",
  },
  {
    id: "mock-meta-2",
    platform: "META",
    externalAdId: "23456789012345679",
    advertiserName: "NovaSkin Beauty",
    advertiserId: "987654321",
    advertiserUrl: "https://www.facebook.com/novaskinbeauty",
    title: "Glow Up With NovaSkin",
    body: "Say goodbye to dull skin! NovaSkin's vitamin C serum delivers visible results in just 7 days. Join 50,000+ happy customers.",
    creativeType: "VIDEO",
    imageUrl: null,
    videoUrl: "https://placehold.co/1080x1080/EC4899/white?text=NovaSkin+Video",
    snapshotUrl: "https://www.facebook.com/ads/library/?id=23456789012345679",
    landingUrl: "https://novaskin.com/serum",
    callToAction: "LEARN_MORE",
    firstShownDate: makeDate(45),
    lastShownDate: null,
    status: "ACTIVE",
    countryCode: "US",
    publisherPlatforms: ["facebook", "instagram", "messenger"],
    reach: "180000-220000",
    impressions: null,
    views: null,
    spend: null,
    likes: null,
    comments: null,
    shares: null,
    engagementRate: null,
    rawData: { source: "mock", version: "1.0" },
    dataSource: "MockProvider",
    dataConfidence: "UNKNOWN",
  },
  {
    id: "mock-meta-3",
    platform: "META",
    externalAdId: "23456789012345680",
    advertiserName: "PetPal Store",
    advertiserId: "111222333",
    advertiserUrl: "https://www.facebook.com/petpalstore",
    title: "Your Pet Deserves the Best",
    body: "Premium organic pet food delivered to your door. No fillers, no preservatives. Free shipping on orders over $49.",
    creativeType: "IMAGE",
    imageUrl: "https://placehold.co/1200x628/10B981/white?text=PetPal+Store",
    videoUrl: null,
    snapshotUrl: "https://www.facebook.com/ads/library/?id=23456789012345680",
    landingUrl: "https://petpalstore.com",
    callToAction: "ORDER_NOW",
    firstShownDate: makeDate(12),
    lastShownDate: null,
    status: "ACTIVE",
    countryCode: "US",
    publisherPlatforms: ["facebook"],
    reach: null,
    impressions: null,
    views: null,
    spend: null,
    likes: 89,
    comments: 12,
    shares: 8,
    engagementRate: null,
    rawData: { source: "mock", version: "1.0" },
    dataSource: "MockProvider",
    dataConfidence: "UNKNOWN",
  },
  {
    id: "mock-meta-4",
    platform: "META",
    externalAdId: "23456789012345681",
    advertiserName: "TechGadgets Pro",
    advertiserId: "444555666",
    advertiserUrl: "https://www.facebook.com/techgadgetspro",
    title: "The Smartwatch That Does It All",
    body: "Track fitness, receive calls, reply to messages — all from your wrist. TechGadgets Pro X8 now 30% off. Limited units remaining.",
    creativeType: "IMAGE",
    imageUrl: "https://placehold.co/1200x628/F59E0B/white?text=TechGadgets+Pro",
    videoUrl: null,
    snapshotUrl: "https://www.facebook.com/ads/library/?id=23456789012345681",
    landingUrl: "https://techgadgetspro.com/x8",
    callToAction: "SHOP_NOW",
    firstShownDate: makeDate(3),
    lastShownDate: null,
    status: "ACTIVE",
    countryCode: "US",
    publisherPlatforms: ["facebook", "instagram"],
    reach: null,
    impressions: null,
    views: null,
    spend: null,
    likes: null,
    comments: null,
    shares: null,
    engagementRate: null,
    rawData: { source: "mock", version: "1.0" },
    dataSource: "MockProvider",
    dataConfidence: "UNKNOWN",
  },
  {
    id: "mock-meta-5",
    platform: "META",
    externalAdId: "23456789012345682",
    advertiserName: "HomeDecor Hub",
    advertiserId: "777888999",
    advertiserUrl: "https://www.facebook.com/homedecorhub",
    title: "Refresh Your Space",
    body: "Modern furniture at affordable prices. Shop our summer collection — up to 40% off on select items. Free delivery on all orders.",
    creativeType: "IMAGE",
    imageUrl: "https://placehold.co/1200x628/8B5CF6/white?text=HomeDecor+Hub",
    videoUrl: null,
    snapshotUrl: "https://www.facebook.com/ads/library/?id=23456789012345682",
    landingUrl: "https://homedecorhub.com/summer",
    callToAction: "SHOP_NOW",
    firstShownDate: makeDate(90),
    lastShownDate: makeDate(5),
    status: "INACTIVE",
    countryCode: "US",
    publisherPlatforms: ["facebook", "instagram"],
    reach: "420000-500000",
    impressions: "2100000-2500000",
    views: null,
    spend: "15000-20000",
    likes: 8900,
    comments: 720,
    shares: 340,
    engagementRate: 0.045,
    rawData: { source: "mock", version: "1.0" },
    dataSource: "MockProvider",
    dataConfidence: "UNKNOWN",
  },
];

const TIKTOK_ADS: NormalizedAd[] = [
  {
    id: "mock-tiktok-1",
    platform: "TIKTOK",
    externalAdId: "7234567890123456789",
    advertiserName: "GlowSkin Official",
    advertiserId: "tiktok-adv-1001",
    advertiserUrl: "https://www.tiktok.com/@glowskinofficial",
    title: "POV: You Found the Secret to Glass Skin",
    body: "This serum changed everything for me 😭✨ #skincare #glowup #tiktokbeauty #skintok",
    creativeType: "VIDEO",
    imageUrl: null,
    videoUrl: "https://placehold.co/1080x1920/EC4899/white?text=GlowSkin+Video",
    snapshotUrl: null,
    landingUrl: "https://glowskin.co/serum",
    callToAction: "Shop Now",
    firstShownDate: makeDate(65),
    lastShownDate: null,
    status: "ACTIVE",
    countryCode: "US",
    publisherPlatforms: ["tiktok"],
    reach: null,
    impressions: null,
    views: null,
    spend: null,
    likes: null,
    comments: null,
    shares: null,
    engagementRate: null,
    rawData: { source: "mock", version: "1.0" },
    dataSource: "MockProvider",
    dataConfidence: "UNKNOWN",
  },
  {
    id: "mock-tiktok-2",
    platform: "TIKTOK",
    externalAdId: "7234567890123456790",
    advertiserName: "QuickFit App",
    advertiserId: "tiktok-adv-1002",
    advertiserUrl: "https://www.tiktok.com/@quickfitapp",
    title: "I Lost 10kg Using This Free App",
    body: "No gym needed. 15-min workouts that actually work 💪 Try QuickFit free for 7 days. Link in bio.",
    creativeType: "VIDEO",
    imageUrl: null,
    videoUrl: "https://placehold.co/1080x1920/4F46E5/white?text=QuickFit+App+Video",
    snapshotUrl: null,
    landingUrl: "https://quickfitapp.com/download",
    callToAction: "Download",
    firstShownDate: makeDate(38),
    lastShownDate: null,
    status: "ACTIVE",
    countryCode: "US",
    publisherPlatforms: ["tiktok"],
    reach: null,
    impressions: null,
    views: null,
    spend: null,
    likes: null,
    comments: null,
    shares: null,
    engagementRate: null,
    rawData: { source: "mock", version: "1.0" },
    dataSource: "MockProvider",
    dataConfidence: "UNKNOWN",
  },
  {
    id: "mock-tiktok-3",
    platform: "TIKTOK",
    externalAdId: "7234567890123456791",
    advertiserName: "ByteBook Learning",
    advertiserId: "tiktok-adv-1003",
    advertiserUrl: "https://www.tiktok.com/@bytebooklearning",
    title: "Learn to Code in 30 Days",
    body: "Thousands of students landed tech jobs using ByteBook. Start for free. No experience needed.",
    creativeType: "VIDEO",
    imageUrl: null,
    videoUrl: "https://placehold.co/1080x1920/10B981/white?text=ByteBook+Video",
    snapshotUrl: null,
    landingUrl: "https://bytebook.io",
    callToAction: "Sign Up",
    firstShownDate: makeDate(5),
    lastShownDate: null,
    status: "ACTIVE",
    countryCode: "US",
    publisherPlatforms: ["tiktok"],
    reach: null,
    impressions: null,
    views: null,
    spend: null,
    likes: null,
    comments: null,
    shares: null,
    engagementRate: null,
    rawData: { source: "mock", version: "1.0" },
    dataSource: "MockProvider",
    dataConfidence: "UNKNOWN",
  },
];

function filterAds(ads: NormalizedAd[], input: SearchAdsInput): NormalizedAd[] {
  const kw = input.keyword.toLowerCase();
  return ads.filter((ad) => {
    const matchesKeyword =
      ad.title?.toLowerCase().includes(kw) ||
      ad.body?.toLowerCase().includes(kw) ||
      ad.advertiserName.toLowerCase().includes(kw);

    const matchesStatus =
      input.status === "ALL" ||
      ad.status === input.status;

    const matchesCountry =
      ad.countryCode === input.countryCode;

    return matchesKeyword && matchesStatus && matchesCountry;
  });
}

export class MockMetaProvider implements AdDataProvider {
  name = "MockMetaProvider";
  platform = "META" as const;

  isAvailable() {
    return true;
  }

  async searchAds(input: SearchAdsInput): Promise<NormalizedAd[]> {
    await new Promise((r) => setTimeout(r, 300));
    if (input.platform !== "META" && input.platform !== "ALL") return [];
    const filtered = filterAds(META_ADS, input);
    return filtered.slice(0, input.limit ?? 20);
  }
}

export class MockTikTokProvider implements AdDataProvider {
  name = "MockTikTokProvider";
  platform = "TIKTOK" as const;

  isAvailable() {
    return true;
  }

  async searchAds(input: SearchAdsInput): Promise<NormalizedAd[]> {
    await new Promise((r) => setTimeout(r, 300));
    if (input.platform !== "TIKTOK" && input.platform !== "ALL") return [];
    const filtered = filterAds(TIKTOK_ADS, input);
    return filtered.slice(0, input.limit ?? 20);
  }
}
