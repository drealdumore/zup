import type { UnsplashImage, UnsplashSearchResponse } from "@/types/unsplash";

export async function getRandomImages(count = 4): Promise<UnsplashImage[]> {
  try {
    const response = await fetch(`/api/unsplash/random?count=${count}`);

    if (!response.ok) {
      throw new Error("Failed to fetch random images");
    }

    return await response.json();
  } catch (error) {
    console.error("Error fetching random images:", error);
    throw error;
  }
}

export async function searchImages(
  query: string,
  page = 1,
  perPage = 12,
): Promise<UnsplashSearchResponse> {
  try {
    const response = await fetch(
      `/api/unsplash/search?query=${encodeURIComponent(
        query,
      )}&page=${page}&per_page=${perPage}`,
    );

    if (!response.ok) {
      throw new Error("Failed to search images");
    }

    return await response.json();
  } catch (error) {
    console.error("Error searching images:", error);
    throw error;
  }
}

export async function triggerDownload(downloadLocation: string) {
  try {
    await fetch("/api/unsplash/download", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ downloadLocation }),
    });
  } catch (error) {
    console.error("Error triggering download:", error);
  }
}
