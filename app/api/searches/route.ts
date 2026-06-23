import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";

export async function GET() {
  try {
    const searches = await prisma.userSearchRun.findMany({
      orderBy: { createdAt: "desc" },
      take: 50,
      select: {
        id: true,
        keyword: true,
        countryCode: true,
        platform: true,
        status: true,
        totalFound: true,
        createdAt: true,
      },
    });
    return NextResponse.json(searches);
  } catch (err) {
    console.error("Failed to fetch searches:", err);
    return NextResponse.json([], { status: 200 });
  }
}
