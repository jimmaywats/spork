import { NextRequest, NextResponse } from "next/server";
import { searchRestaurants } from "@/lib/ai";
import { SearchRequest } from "@/lib/types";

export async function POST(request: NextRequest) {
  try {
    const body = (await request.json()) as SearchRequest;

    if (!body.query || typeof body.query !== "string") {
      return NextResponse.json(
        { error: "Query is required" },
        { status: 400 }
      );
    }

    const query = body.query.trim();
    if (query.length < 3) {
      return NextResponse.json(
        { error: "Query must be at least 3 characters" },
        { status: 400 }
      );
    }

    if (query.length > 500) {
      return NextResponse.json(
        { error: "Query must be less than 500 characters" },
        { status: 400 }
      );
    }

    const result = await searchRestaurants(query);

    return NextResponse.json(result);
  } catch (error) {
    console.error("Search error:", error);
    return NextResponse.json(
      { error: "Failed to search for restaurants" },
      { status: 500 }
    );
  }
}
