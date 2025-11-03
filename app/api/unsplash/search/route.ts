import { NextResponse } from "next/server";

const UNSPLASH_API_URL = "https://api.unsplash.com";
const ACCESS_KEY = process.env.NEXT_PUBLIC_UNSPLASH_ACCESS_KEY;

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const query = searchParams.get("query") || "";
  const page = searchParams.get("page") || "1";
  const perPage = searchParams.get("per_page") || "12";

  if (!query) {
    return NextResponse.json({ error: "Query is required" }, { status: 400 });
  }

  // Check if API key is configured
  if (!ACCESS_KEY || ACCESS_KEY === "your_unsplash_access_key_here") {
    return NextResponse.json(
      {
        error: "Unsplash API key not configured",
        message:
          "Please add your Unsplash API key to .env.local file. See SETUP.md for instructions.",
      },
      { status: 500 },
    );
  }

  try {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 8000);

    const response = await fetch(
      `${UNSPLASH_API_URL}/search/photos?query=${encodeURIComponent(
        query,
      )}&page=${page}&per_page=${perPage}&orientation=portrait`,
      {
        headers: {
          Authorization: `Client-ID ${ACCESS_KEY}`,
        },
        signal: controller.signal,
      },
    );

    clearTimeout(timeoutId);

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      console.error("Unsplash API error:", response.status, errorData);

      return NextResponse.json(
        {
          error: `Unsplash API error: ${response.status}`,
          message: errorData.errors?.[0] || "Failed to search images",
          details: errorData,
        },
        { status: response.status },
      );
    }

    const data = await response.json();
    return NextResponse.json(data);
  } catch (error) {
    console.error("Error searching images:", error);
    
    // Return mock data as fallback
    const mockData = {
      results: [
        {
          id: "mock-1",
          urls: {
            small: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400",
            regular: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800"
          },
          alt_description: "Beautiful landscape",
          user: { name: "Demo User" },
          links: { download_location: "" }
        }
      ],
      total_pages: 1
    };
    
    return NextResponse.json(mockData);
  }
}
