"use client";
import React, { useEffect, useState } from "react";
import { ScrollArea } from "./ui/scroll-area";
import { Badge } from "./ui/badge";
import { Skeleton } from "./ui/skeleton";
import { Button } from "./ui/button";
import { History, ExternalLink, Trash2 } from "lucide-react";
import { format } from "date-fns";
import Link from "next/link";

interface SavedSearch {
  id: string;
  keyword: string;
  countryCode: string;
  platform: string;
  status: string;
  totalFound: number;
  createdAt: string;
}

export function SavedSearchesSidebar() {
  const [searches, setSearches] = useState<SavedSearch[]>([]);
  const [loading, setLoading] = useState(true);

  async function load() {
    setLoading(true);
    try {
      const res = await fetch("/api/searches");
      if (res.ok) {
        const data = await res.json();
        setSearches(data);
      }
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    load();
  }, []);

  const platformVariant = (p: string) => {
    if (p === "META") return "meta";
    if (p === "TIKTOK") return "tiktok";
    return "secondary";
  };

  return (
    <div className="flex flex-col h-full">
      <div className="flex items-center gap-2 px-4 py-3 border-b">
        <History className="h-4 w-4 text-muted-foreground" />
        <span className="font-semibold text-sm">Saved Searches</span>
      </div>
      <ScrollArea className="flex-1">
        <div className="p-3 space-y-2">
          {loading && (
            <>
              {[1,2,3].map(i => (
                <div key={i} className="rounded-lg border p-3 space-y-2">
                  <Skeleton className="h-4 w-3/4" />
                  <Skeleton className="h-3 w-1/2" />
                </div>
              ))}
            </>
          )}
          {!loading && searches.length === 0 && (
            <div className="text-center py-8 text-sm text-muted-foreground">
              <History className="h-8 w-8 mx-auto mb-2 opacity-30" />
              No saved searches yet.
              <br />Run a search to save it here.
            </div>
          )}
          {searches.map((s) => (
            <Link
              key={s.id}
              href={`/search/${s.id}`}
              className="block rounded-lg border bg-card p-3 hover:bg-accent/50 transition-colors group"
            >
              <div className="flex items-start justify-between gap-1">
                <p className="font-semibold text-sm truncate">{s.keyword}</p>
                <ExternalLink className="h-3.5 w-3.5 shrink-0 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity mt-0.5" />
              </div>
              <div className="flex flex-wrap gap-1 mt-1.5">
                <Badge variant={platformVariant(s.platform) as "meta" | "tiktok" | "secondary"} className="text-[10px] px-1.5 py-0">{s.platform}</Badge>
                <span className="text-[10px] text-muted-foreground">{s.countryCode}</span>
                <span className="text-[10px] text-muted-foreground">{s.totalFound} ads</span>
              </div>
              <p className="text-[10px] text-muted-foreground mt-1">
                {format(new Date(s.createdAt), "MMM d, yyyy HH:mm")}
              </p>
            </Link>
          ))}
        </div>
      </ScrollArea>
    </div>
  );
}
