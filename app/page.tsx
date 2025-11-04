"use client";

import Image from "next/image";
import Pill from "../components/Pill";
import Button from "../components/Button";
import Card from "../components/Card";
import FontSelector from "../components/FontSelector";
import { useState, useRef, useEffect } from "react";
import { UnsplashImage } from "../types/unsplash";
import {
  getRandomImages,
  searchImages,
  triggerDownload,
} from "../lib/unsplash";

const FONTS = [
  { name: "Blanka", value: "Blanka" },
  { name: "Bodar", value: "Bodar" },
  { name: "DM Sans", value: "DM Sans" },
  { name: "Instrument Serif", value: "Instrument Serif" },
  { name: "Metro", value: "Metro" },
  { name: "Arial", value: "Arial, sans-serif" },
];

const COLORS = [
  { name: "White", value: "#FFFFFF" },
  { name: "Black", value: "#000000" },
  { name: "Gold", value: "#FFD700" },
  { name: "Silver", value: "#C0C0C0" },
  { name: "Rose", value: "#FF69B4" },
  { name: "Sky Blue", value: "#87CEEB" },
  { name: "Coral", value: "#FF7F50" },
];

export default function Home() {
  const [randomImages, setRandomImages] = useState<UnsplashImage[]>([]);
  const [searchResults, setSearchResults] = useState<UnsplashImage[]>([]);
  const [selectedImage, setSelectedImage] = useState<UnsplashImage | null>(
    null
  );
  const [userName, setUserName] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(true);
  const [selectedFont, setSelectedFont] = useState(FONTS[0].value);
  const [selectedColor, setSelectedColor] = useState(COLORS[0].value);
  const [activeTab, setActiveTab] = useState("random");
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const customizeRef = useRef<HTMLDivElement>(null);
  const [cardReady, setCardReady] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [apiError, setApiError] = useState(false);

  useEffect(() => {
    loadRandomImages();
  }, []);

  useEffect(() => {
    if (searchQuery.trim()) {
      const debounce = setTimeout(() => {
        performSearch(searchQuery, 1);
      }, 500);
      return () => clearTimeout(debounce);
    }
  }, [searchQuery]);

  const loadRandomImages = async () => {
    setLoading(true);
    setApiError(false);
    try {
      const images = await getRandomImages(4);
      setRandomImages(images);
    } catch (error) {
      console.error("Failed to load random images:", error);
      setApiError(true);
    } finally {
      setLoading(false);
    }
  };

  const performSearch = async (query: string, page: number) => {
    if (!query.trim()) return;

    setLoading(true);
    try {
      const result = await searchImages(query, page, 12);
      setSearchResults(result.results);
      setTotalPages(result.total_pages);
      setCurrentPage(page);
    } catch (error) {
      console.error("Failed to search images:", error);
    } finally {
      setLoading(false);
    }
  };

  const handlePageChange = (newPage: number) => {
    if (newPage >= 1 && newPage <= totalPages) {
      performSearch(searchQuery, newPage);
    }
  };

  useEffect(() => {
    if (selectedImage) {
      drawCard();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedImage, userName, selectedFont, selectedColor]);

  const drawCard = async () => {
    if (!selectedImage || !canvasRef.current) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    setCardReady(false);

    const img = new window.Image();
    img.crossOrigin = "anonymous";

    img.onload = () => {
      const aspectRatio = 4 / 5;
      canvas.width = 800;
      canvas.height = 1000;

      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);

      const gradient = ctx.createLinearGradient(0, 0, 0, canvas.height);
      gradient.addColorStop(0, "rgba(0, 0, 0, 0.5)");
      gradient.addColorStop(0.3, "rgba(0, 0, 0, 0)");
      gradient.addColorStop(0.7, "rgba(0, 0, 0, 0)");
      gradient.addColorStop(1, "rgba(0, 0, 0, 0.6)");
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      ctx.textAlign = "center";
      ctx.fillStyle = selectedColor;

      const titleSize = selectedFont === "Metro" ? 70 : 120;
      const nameSize = selectedFont === "Metro" ? 60 : 80;

      ctx.font = `bold ${titleSize}px ${selectedFont}`;
      ctx.shadowColor = "rgba(0, 0, 0, 0.8)";
      ctx.shadowBlur = 15;
      ctx.shadowOffsetX = 3;
      ctx.shadowOffsetY = 3;
      ctx.fillText("Thank You", canvas.width / 2, 180);

      if (userName.trim()) {
        ctx.font = `600 ${nameSize}px ${selectedFont}`;
        const capitalizedName =
          userName.charAt(0).toUpperCase() + userName.slice(1).toLowerCase();
        ctx.fillText(capitalizedName, canvas.width / 2, canvas.height - 120);
      }

      setCardReady(true);
    };

    img.src = selectedImage.urls.regular;
  };

  const handleDownload = async () => {
    if (!canvasRef.current || !selectedImage) return;

    if (selectedImage.links.download_location) {
      await triggerDownload(selectedImage.links.download_location);
    }

    const canvas = canvasRef.current;
    const link = document.createElement("a");
    const cleanName = userName.trim().toLowerCase();
    link.download = `${cleanName}'s thank you card.png`;
    link.href = canvas.toDataURL("image/png");
    link.click();
  };

  const displayImages = activeTab === "random" ? randomImages : searchResults;

  return (
    <div
      className="flex min-h-screen flex-col items-center justify-center bg-zinc-50 font-dm-sans"
      style={{ scrollBehavior: "smooth" }}
    >
      <main className="flex min-h-screen w-full max-w-3xl flex-col py-22 md:py-32 px-4 md:px-16 items-start">
        <Pill color="black">Thank You Card Generator</Pill>
        <h1 className="max-w-4xl pt-4 text-3xl font-bold leading-tight font-instrument-serif text-black sm:text-4xl md:text-5xl">
          Create beautiful personalized thank you cards
        </h1>

        <div className="flex justify-center items-center">
          <div className="flex pt-8 justify-center items-center gap-3 md:gap-8">
            <Button
              variant={activeTab === "random" ? "primary" : "outline"}
              onClick={() => setActiveTab("random")}
            >
              Random Images
            </Button>
            <Button
              variant={activeTab === "search" ? "primary" : "outline"}
              onClick={() => setActiveTab("search")}
            >
              Search Images
            </Button>
          </div>
        </div>

        {activeTab === "search" && (
          <div className="w-full pt-4">
            <input
              type="text"
              placeholder="Search for images..."
              className="w-full p-3 border border-gray-200 rounded-xl focus:border-gray-300 transition-all"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        )}

        <div className="w-full pt-4">
          {loading && displayImages.length === 0 ? (
            <div className="grid grid-cols-2 gap-4">
              {[1, 2, 3, 4].map((i) => (
                <Card key={i}>
                  <div className="w-full aspect-4/5 bg-slate-200 animate-pulse rounded-lg" />
                  <div className="p-2">
                    <div className="h-3 bg-slate-200 rounded animate-pulse" />
                  </div>
                </Card>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-4">
              {displayImages.map((image) => (
                <Card
                  key={image.id}
                  className={`cursor-pointer overflow-hidden transition-all duration-500 hover:shadow-2xl hover:scale-[1.02] hover:bg-white/20 ${
                    selectedImage?.id === image.id
                      ? "ring-2 ring-gray-400 shadow-2xl"
                      : ""
                  }`}
                  onClick={() => {
                    setSelectedImage(image);
                    setTimeout(() => {
                      customizeRef.current?.scrollIntoView({
                        behavior: "smooth",
                        block: "center",
                        inline: "nearest",
                      });
                    }, 300);
                  }}
                >
                  <img
                    src={image.urls.small}
                    alt={image.alt_description || "Unsplash image"}
                    className="w-full aspect-4/5 object-cover rounded-lg transition-all duration-300 ease-in-out"
                  />
                  <div className="p-2">
                    <p className="text-xs text-slate-600 truncate">
                      by {image.user.name}
                    </p>
                  </div>
                </Card>
              ))}
            </div>
          )}
        </div>

        <div ref={customizeRef} className="pt-8 w-full">
          <Card>
            <h4 className="text-base sm:text-lg font-semibold text-gray-900 mb-4">
              Customize Card
            </h4>
            <p className="mt-2 text-xs sm:text-sm text-gray-600">
              Add name, and download custom card.
            </p>

            <div className="space-y-4">
              <div>
                <label className="text-xs sm:text-sm text-gray-800 font-semibold">
                  Name
                </label>

                <input
                  type="text"
                  id="fullName"
                  className="outline-0 capitalize rounded-xl w-full p-2 border border-gray-200 focus:border-gray-300 transition-all duration-300"
                  placeholder="Enter name"
                  value={userName}
                  onChange={(e) => setUserName(e.target.value)}
                  required
                ></input>
              </div>

              <FontSelector
                fonts={FONTS}
                selectedFont={selectedFont}
                onFontChange={setSelectedFont}
              />

              <div>
                <label className="text-xs sm:text-sm text-gray-800 font-semibold">
                  Text Color
                </label>
                <div className="grid grid-cols-7 gap-2">
                  {COLORS.map((color) => (
                    <button
                      key={color.value}
                      onClick={() => setSelectedColor(color.value)}
                      className={`w-10 h-10 rounded-full border-2 transition-all duration-200 hover:scale-105 ${
                        selectedColor === color.value
                          ? "scale-110 shadow-lg border-gray-500"
                          : "border-gray-200 hover:border-gray-300"
                      }`}
                      style={{ backgroundColor: color.value }}
                      title={color.name}
                    />
                  ))}
                </div>
              </div>
            </div>
          </Card>
        </div>

        <div className="pt-8 w-full">
          {!selectedImage && (
            <Card>
              <div>
                <h4 className="text-base sm:text-lg font-semibold text-gray-900 mb-4">
                  Select an image to get started
                </h4>
                <p className="mt-2 text-xs sm:text-sm text-gray-600">
                  Choose from random images or search for specific themes
                </p>
              </div>
            </Card>
          )}
          {selectedImage && (
            <Card>
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h4 className="text-base sm:text-lg font-semibold text-gray-900 mb-4">
                    Preview
                  </h4>
                  <p className="mt-2 text-xs sm:text-sm text-gray-600">
                    Add name, and download custom card.
                  </p>
                </div>
                <div>
                  <Button
                    onClick={handleDownload}
                    disabled={!cardReady || !userName.trim()}
                  >
                    Download Card
                  </Button>
                </div>
              </div>

              <div className="relative w-full" style={{ minHeight: "20vh" }}>
                <canvas
                  ref={canvasRef}
                  className="w-full shadow-lg rounded-3xl bg-gray-50 border border-gray-200"
                  style={{
                    aspectRatio: "4/5",
                  }}
                />
                <button
                  onClick={() => setSelectedImage(null)}
                  className="absolute top-3 right-3 w-7 h-7 bg-white/90 hover:bg-white rounded-full flex items-center justify-center shadow-lg transition-colors duration-200"
                  title="Cancel selection"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="opacity-70"
                    aria-hidden="true"
                  >
                    <path d="M18 6 6 18"></path>
                    <path d="m6 6 12 12"></path>
                  </svg>
                </button>
              </div>

              <div className="mt-4 p-3 bg-slate-50 rounded-lg text-xs sm:text-sm text-gray-600 font-semibold">
                <p>
                  Photo by{" "}
                  <a
                    href={`https://unsplash.com/?user=${selectedImage.user.username}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-medium hover:underline"
                  >
                    {selectedImage.user.name}
                  </a>{" "}
                  on{" "}
                  <a
                    href="https://unsplash.com/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-medium hover:underline"
                  >
                    Unsplash
                  </a>
                </p>
              </div>
            </Card>
          )}
        </div>
      </main>
    </div>
  );
}
