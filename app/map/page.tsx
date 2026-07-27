"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import Link from "next/link";
import { SearchResult, Restaurant } from "@/lib/types";
import { MapView } from "@/components/MapView";
import { RestaurantCard } from "@/components/RestaurantCard";
import { Button } from "@/components/ui/Button";

export default function MapPage() {
  const router = useRouter();
  const [results, setResults] = useState<SearchResult | null>(null);
  const [selectedRestaurant, setSelectedRestaurant] = useState<Restaurant | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Get results from session storage for client-only hydration
    const stored = sessionStorage.getItem("search-results");

    if (stored) {
      try {
        // eslint-disable-next-line react-hooks/set-state-in-effect
        setResults(JSON.parse(stored));
      } catch {
        router.push("/");
      }
    } else {
      router.push("/");
    }

    setLoading(false);
  }, [router]);

  const handleMarkerClick = (restaurant: Restaurant) => {
    setSelectedRestaurant(restaurant);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="animate-pulse text-muted">Loading map...</div>
      </div>
    );
  }

  if (!results || results.restaurants.length === 0) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">No restaurants to display</h1>
          <Button onClick={() => router.push("/")}>Back to Home</Button>
        </div>
      </div>
    );
  }

  return (
    <div className="h-screen flex flex-col">
      {/* Header */}
      <header className="border-b border-border bg-card shrink-0 z-10">
        <div className="px-4 py-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Link href="/" className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
                  <svg
                    className="w-5 h-5 text-white"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"
                    />
                  </svg>
                </div>
                <span className="text-xl font-bold">
                  Spork<span className="text-accent">NYC</span>
                </span>
              </Link>
              <span className="text-muted">•</span>
              <span className="text-sm text-muted">
                {results.restaurants.length} places found
              </span>
            </div>
            <Button variant="outline" onClick={() => router.back()}>
              <svg
                className="w-4 h-4 mr-2"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 10h16M4 14h16M4 18h16"
                />
              </svg>
              List View
            </Button>
          </div>
        </div>
      </header>

      {/* Map and Sidebar */}
      <div className="flex-1 flex overflow-hidden">
        {/* Sidebar - Restaurant List */}
        <div className="w-96 border-r border-border bg-card overflow-y-auto hidden lg:block">
          <div className="p-4 space-y-4">
            <h2 className="font-semibold text-lg">{results.title}</h2>
            <div className="space-y-3">
              {results.restaurants.map((restaurant) => (
                <div
                  key={restaurant.id}
                  className={`cursor-pointer transition-all ${
                    selectedRestaurant?.id === restaurant.id
                      ? "ring-2 ring-primary rounded-xl"
                      : ""
                  }`}
                  onClick={() => setSelectedRestaurant(restaurant)}
                >
                  <RestaurantCard restaurant={restaurant} />
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Map */}
        <div className="flex-1 relative">
          <MapView
            restaurants={results.restaurants}
            onMarkerClick={handleMarkerClick}
          />

          {/* Selected Restaurant Card (Mobile) */}
          {selectedRestaurant && (
            <div className="absolute bottom-4 left-4 right-4 lg:hidden">
              <div className="bg-card rounded-xl shadow-lg border border-border">
                <button
                  onClick={() => setSelectedRestaurant(null)}
                  className="absolute -top-2 -right-2 w-8 h-8 bg-card border border-border rounded-full flex items-center justify-center shadow-md hover:bg-border transition-colors"
                >
                  <svg
                    className="w-4 h-4"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M6 18L18 6M6 6l12 12"
                    />
                  </svg>
                </button>
                <RestaurantCard restaurant={selectedRestaurant} />
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
