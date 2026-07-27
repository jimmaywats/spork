"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Card, CardContent } from "./ui/Card";

const STORAGE_KEY = "spork-recent-searches";
const MAX_RECENT = 5;

export function getRecentSearches(): string[] {
  if (typeof window === "undefined") return [];
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored ? JSON.parse(stored) : [];
  } catch {
    return [];
  }
}

export function addRecentSearch(query: string) {
  if (typeof window === "undefined") return;
  try {
    const recent = getRecentSearches().filter((s) => s !== query);
    recent.unshift(query);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(recent.slice(0, MAX_RECENT)));
  } catch {
    // Ignore storage errors
  }
}

export function RecentSearches() {
  const [searches, setSearches] = useState<string[]>([]);
  const router = useRouter();

  useEffect(() => {
    // Reading from localStorage for client-only hydration
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setSearches(getRecentSearches());
  }, []);

  if (searches.length === 0) return null;

  return (
    <div className="space-y-3">
      <h3 className="text-sm font-medium text-muted uppercase tracking-wide">
        Recent Searches
      </h3>
      <div className="grid gap-2">
        {searches.map((search, index) => (
          <Card
            key={index}
            hover
            onClick={() => router.push(`/results?q=${encodeURIComponent(search)}`)}
            className="!py-0"
          >
            <CardContent className="flex items-center gap-3 !py-3">
              <svg
                className="w-4 h-4 text-muted"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
              <span className="text-sm">{search}</span>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
