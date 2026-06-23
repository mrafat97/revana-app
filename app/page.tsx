"use client";
import React, { useState } from "react";
import { SearchForm, SearchFormValues } from "@/components/SearchForm";
import { ResultsPanel } from "@/components/ResultsPanel";
import { SavedSearchesSidebar } from "@/components/SavedSearchesSidebar";
import { NormalizedAd, ProviderError } from "@/lib/providers/types";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Search, Zap } from "lucide-react";

export default function HomePage() {
  const [isLoading, setIsLoading] = useState(false);
  const [ads, setAds] = useState<NormalizedAd[]>([]);
  const [errors, setErrors] = useState<ProviderError[]>([]);
  const [searchRunId, setSearchRunId] = useState<string | null>(null);
  const [lastSearch, setLastSearch] = useState<SearchFormValues | null>(null);
  const [hasSearched, setHasSearched] = useState(false);

  async function handleSearch(values: SearchFormValues) {
    setIsLoading(true);
    setHasSearched(true);
    setLastSearch(values);
    setAds([]);
    setErrors([]);
    setSearchRunId(null);

    try {
      const res = await fetch("/api/search", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      const data = await res.json();
      if (!res.ok) {
        setErrors([{ providerName: "API", platform: "OTHER", message: data.error ?? "Search failed", code: "API_ERROR" }]);
      } else {
        setAds(data.ads ?? []);
        setErrors(data.errors ?? []);
        setSearchRunId(data.searchRunId ?? null);
      }
    } catch (err) {
      setErrors([{ providerName: "Network", platform: "OTHER", message: "Network error. Please try again.", code: "NETWORK_ERROR" }]);
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="max-w-screen-2xl mx-auto flex h-full">
      {/* Sidebar */}
      <aside className="hidden lg:flex w-64 xl:w-72 shrink-0 border-r flex-col h-[calc(100vh-56px)] sticky top-14 overflow-hidden">
        <SavedSearchesSidebar />
      </aside>

      {/* Main content */}
      <div className="flex-1 min-w-0 p-4 sm:p-6 space-y-6">
        {/* Hero / Search */}
        <Card>
          <CardHeader className="pb-4">
            <div className="flex items-center gap-3">
              <div className="h-9 w-9 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center shrink-0">
                <Search className="h-5 w-5 text-white" />
              </div>
              <div>
                <CardTitle className="text-xl">Search Active Ads</CardTitle>
                <p className="text-sm text-muted-foreground mt-0.5">
                  Find active ads by keyword, country, and platform
                </p>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <SearchForm onSearch={handleSearch} isLoading={isLoading} />
          </CardContent>
        </Card>

        {/* Empty/Hero state before first search */}
        {!hasSearched && !isLoading && (
          <div className="rounded-2xl border border-dashed bg-gradient-to-br from-slate-50 to-indigo-50/40 p-12 text-center space-y-4">
            <div className="h-16 w-16 rounded-2xl bg-gradient-to-br from-indigo-100 to-purple-100 flex items-center justify-center mx-auto">
              <Zap className="h-8 w-8 text-indigo-500" />
            </div>
            <div>
              <h2 className="text-xl font-semibold">Discover what&apos;s working for your competitors</h2>
              <p className="text-sm text-muted-foreground mt-1 max-w-md mx-auto">
                Enter a product keyword above, choose your target country and platform, and see active ads with performance signals.
              </p>
            </div>
            <div className="flex flex-wrap justify-center gap-2 text-xs text-muted-foreground">
              <span className="rounded-full bg-white border px-3 py-1">protein powder</span>
              <span className="rounded-full bg-white border px-3 py-1">skincare serum</span>
              <span className="rounded-full bg-white border px-3 py-1">wireless earbuds</span>
              <span className="rounded-full bg-white border px-3 py-1">weight loss</span>
              <span className="rounded-full bg-white border px-3 py-1">pet food</span>
            </div>
          </div>
        )}

        {/* Results */}
        {(hasSearched || isLoading) && lastSearch && (
          <>
            <Separator />
            <ResultsPanel
              ads={ads}
              errors={errors}
              searchRunId={searchRunId}
              keyword={lastSearch.keyword}
              countryCode={lastSearch.countryCode}
              platform={lastSearch.platform}
              isLoading={isLoading}
            />
          </>
        )}
      </div>
    </div>
  );
}
