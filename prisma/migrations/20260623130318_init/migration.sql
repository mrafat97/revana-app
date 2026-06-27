-- CreateTable
CREATE TABLE "UserSearchRun" (
    "id" TEXT NOT NULL,
    "keyword" TEXT NOT NULL,
    "countryCode" TEXT NOT NULL,
    "platform" TEXT NOT NULL,
    "status" TEXT NOT NULL,
    "dateMin" TEXT,
    "dateMax" TEXT,
    "totalFound" INTEGER NOT NULL DEFAULT 0,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "UserSearchRun_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Ad" (
    "id" TEXT NOT NULL,
    "searchRunId" TEXT NOT NULL,
    "platform" TEXT NOT NULL,
    "externalAdId" TEXT NOT NULL,
    "advertiserName" TEXT NOT NULL,
    "advertiserId" TEXT,
    "advertiserUrl" TEXT,
    "title" TEXT,
    "body" TEXT,
    "creativeType" TEXT,
    "imageUrl" TEXT,
    "videoUrl" TEXT,
    "snapshotUrl" TEXT,
    "landingUrl" TEXT,
    "callToAction" TEXT,
    "firstShownDate" TIMESTAMP(3),
    "lastShownDate" TIMESTAMP(3),
    "status" TEXT NOT NULL,
    "countryCode" TEXT NOT NULL,
    "publisherPlatforms" JSONB,
    "reach" TEXT,
    "impressions" TEXT,
    "views" TEXT,
    "spend" TEXT,
    "likes" INTEGER,
    "comments" INTEGER,
    "shares" INTEGER,
    "engagementRate" DOUBLE PRECISION,
    "rawData" JSONB,
    "dataSource" TEXT NOT NULL,
    "dataConfidence" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "Ad_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "Ad_searchRunId_idx" ON "Ad"("searchRunId");

-- CreateIndex
CREATE INDEX "Ad_platform_idx" ON "Ad"("platform");

-- CreateIndex
CREATE INDEX "Ad_status_idx" ON "Ad"("status");

-- AddForeignKey
ALTER TABLE "Ad" ADD CONSTRAINT "Ad_searchRunId_fkey" FOREIGN KEY ("searchRunId") REFERENCES "UserSearchRun"("id") ON DELETE CASCADE ON UPDATE CASCADE;
