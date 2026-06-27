"use client";
import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { COUNTRIES } from "@/lib/validations";
import { Search, Loader2 } from "lucide-react";

export interface SearchFormValues {
  keyword: string;
  countryCode: string;
  platform: "META" | "TIKTOK" | "ALL";
  status: "ACTIVE" | "INACTIVE" | "ALL";
  dateMin?: string;
  dateMax?: string;
}

interface SearchFormProps {
  onSearch: (values: SearchFormValues) => void;
  isLoading?: boolean;
  initialValues?: Partial<SearchFormValues>;
}

export function SearchForm({ onSearch, isLoading, initialValues }: SearchFormProps) {
  const [keyword, setKeyword] = useState(initialValues?.keyword ?? "");
  const [countryCode, setCountryCode] = useState(initialValues?.countryCode ?? "US");
  const [platform, setPlatform] = useState<"META" | "TIKTOK" | "ALL">(initialValues?.platform ?? "ALL");
  const [status, setStatus] = useState<"ACTIVE" | "INACTIVE" | "ALL">(initialValues?.status ?? "ACTIVE");
  const [dateMin, setDateMin] = useState(initialValues?.dateMin ?? "");
  const [dateMax, setDateMax] = useState(initialValues?.dateMax ?? "");

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!keyword.trim()) return;
    onSearch({ keyword: keyword.trim(), countryCode, platform, status, dateMin: dateMin || undefined, dateMax: dateMax || undefined });
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {/* Keyword */}
      <div className="space-y-1.5">
        <Label htmlFor="keyword">Product Keyword</Label>
        <Input
          id="keyword"
          placeholder="e.g. protein powder, skin serum, wireless earbuds..."
          value={keyword}
          onChange={(e) => setKeyword(e.target.value)}
          disabled={isLoading}
          className="text-base"
        />
      </div>

      {/* Country + Platform + Status */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="space-y-1.5">
          <Label>Country</Label>
          <Select value={countryCode} onValueChange={setCountryCode} disabled={isLoading}>
            <SelectTrigger>
              <SelectValue placeholder="Select country" />
            </SelectTrigger>
            <SelectContent>
              {COUNTRIES.map((c) => (
                <SelectItem key={c.code} value={c.code}>{c.name} ({c.code})</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-1.5">
          <Label>Platform</Label>
          <Select value={platform} onValueChange={(v) => setPlatform(v as typeof platform)} disabled={isLoading}>
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="ALL">All Platforms</SelectItem>
              <SelectItem value="META">Meta (Facebook/Instagram)</SelectItem>
              <SelectItem value="TIKTOK">TikTok</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-1.5">
          <Label>Ad Status</Label>
          <Select value={status} onValueChange={(v) => setStatus(v as typeof status)} disabled={isLoading}>
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="ACTIVE">Active only</SelectItem>
              <SelectItem value="INACTIVE">Inactive only</SelectItem>
              <SelectItem value="ALL">All ads</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Date range */}
      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <Label htmlFor="dateMin">From date (optional)</Label>
          <Input
            id="dateMin"
            type="date"
            value={dateMin}
            onChange={(e) => setDateMin(e.target.value)}
            disabled={isLoading}
          />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="dateMax">To date (optional)</Label>
          <Input
            id="dateMax"
            type="date"
            value={dateMax}
            onChange={(e) => setDateMax(e.target.value)}
            disabled={isLoading}
          />
        </div>
      </div>

      <Button type="submit" className="w-full" size="lg" disabled={isLoading || !keyword.trim()}>
        {isLoading ? (
          <><Loader2 className="h-4 w-4 animate-spin" /> Searching ads...</>
        ) : (
          <><Search className="h-4 w-4" /> Search Ads</>
        )}
      </Button>
    </form>
  );
}
