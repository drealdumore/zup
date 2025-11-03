import { NextResponse } from "next/server";

const ACCESS_KEY = process.env.NEXT_PUBLIC_UNSPLASH_ACCESS_KEY;

export async function POST(request: Request) {
  try {
    const { downloadLocation } = await request.json();

    if (!downloadLocation) {
      return NextResponse.json(
        { error: "Download location is required" },
        { status: 400 },
      );
    }

    await fetch(downloadLocation, {
      headers: {
        Authorization: `Client-ID ${ACCESS_KEY}`,
      },
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Error triggering download:", error);
    return NextResponse.json(
      { error: "Failed to trigger download" },
      { status: 500 },
    );
  }
}
