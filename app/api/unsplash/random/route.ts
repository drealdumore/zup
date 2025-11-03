import { NextResponse } from "next/server";

const UNSPLASH_API_URL = "https://api.unsplash.com";
const ACCESS_KEY = process.env.NEXT_PUBLIC_UNSPLASH_ACCESS_KEY;

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const count = searchParams.get("count") || "4";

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
      `${UNSPLASH_API_URL}/photos/random?count=${count}&orientation=portrait`,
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
          message: errorData.errors?.[0] || "Failed to fetch random images",
          details: errorData,
        },
        { status: response.status },
      );
    }

    const data = await response.json();
    return NextResponse.json(data);
  } catch (error) {
    console.error("Error fetching random images:", error);
    
    // Return mock data as fallback
    const mockData = [
      {
        id: "mock-1",
        urls: {
          small: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400",
          regular: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800"
        },
        alt_description: "Beautiful landscape",
        user: { name: "Demo User" },
        links: { download_location: "" }
      },
      {
        id: "mock-2",
        urls: {
          small: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=400",
          regular: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=800"
        },
        alt_description: "Forest path",
        user: { name: "Demo User" },
        links: { download_location: "" }
      }
    ];
    
    return NextResponse.json(mockData);
  }
}
