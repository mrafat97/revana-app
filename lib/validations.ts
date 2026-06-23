import { z } from "zod";

export const COUNTRIES = [
  { code: "US", name: "United States" },
  { code: "GB", name: "United Kingdom" },
  { code: "CA", name: "Canada" },
  { code: "AU", name: "Australia" },
  { code: "DE", name: "Germany" },
  { code: "FR", name: "France" },
  { code: "AE", name: "UAE" },
  { code: "SA", name: "Saudi Arabia" },
  { code: "EG", name: "Egypt" },
  { code: "IN", name: "India" },
  { code: "BR", name: "Brazil" },
  { code: "MX", name: "Mexico" },
  { code: "NG", name: "Nigeria" },
  { code: "ZA", name: "South Africa" },
  { code: "SG", name: "Singapore" },
  { code: "PH", name: "Philippines" },
  { code: "ID", name: "Indonesia" },
  { code: "MY", name: "Malaysia" },
  { code: "TH", name: "Thailand" },
  { code: "PK", name: "Pakistan" },
];

export const searchSchema = z.object({
  keyword: z.string().min(1, "Keyword is required").max(200),
  countryCode: z.string().length(2, "Country code must be 2 characters"),
  platform: z.enum(["META", "TIKTOK", "ALL"]),
  status: z.enum(["ACTIVE", "INACTIVE", "ALL"]),
  dateMin: z.string().optional(),
  dateMax: z.string().optional(),
  limit: z.number().min(1).max(100).optional().default(30),
});

export type SearchInput = z.infer<typeof searchSchema>;
