"use client";

import { useState } from "react";
import { SporkScore as SporkScoreType } from "@/lib/types";

interface SporkScoreProps {
  score: SporkScoreType;
  compact?: boolean;
}

export function SporkScore({ score, compact = false }: SporkScoreProps) {
  const [expanded, setExpanded] = useState(false);

  const getScoreColor = (value: number) => {
    if (value >= 8.5) return "text-green-600";
    if (value >= 7) return "text-accent";
    if (value >= 5) return "text-yellow-600";
    return "text-red-500";
  };

  const getScoreBg = (value: number) => {
    if (value >= 8.5) return "bg-green-500";
    if (value >= 7) return "bg-accent";
    if (value >= 5) return "bg-yellow-500";
    return "bg-red-500";
  };

  const categories = [
    { key: "queryMatch", label: "Match to Your Vibe", icon: "🎯" },
    { key: "yelpRating", label: "Yelp Rating", icon: "⭐", reviews: score.yelpReviews },
    { key: "googleRating", label: "Google Rating", icon: "🔍", reviews: score.googleReviews },
    { key: "criticLove", label: "Critic Love", icon: "📰" },
    { key: "valueForPrice", label: "Value for Price", icon: "💰" },
    { key: "atmosphere", label: "Atmosphere", icon: "🍽️" },
    { key: "service", label: "Service", icon: "👋" },
  ];

  if (compact) {
    return (
      <div className="flex items-center gap-1.5">
        <div className={`text-sm font-bold ${getScoreColor(score.total)}`}>
          {score.total.toFixed(1)}
        </div>
        <div className="text-xs text-muted">/10</div>
      </div>
    );
  }

  return (
    <div className="w-full">
      {/* Main Score Button */}
      <button
        onClick={() => setExpanded(!expanded)}
        className="w-full flex items-center justify-between p-3 bg-card border border-border rounded-xl hover:bg-border/30 transition-colors"
      >
        <div className="flex items-center gap-3">
          <div className={`text-3xl font-bold ${getScoreColor(score.total)}`}>
            {score.total.toFixed(1)}
          </div>
          <div className="text-left">
            <div className="text-sm font-semibold text-foreground">Spork Score</div>
            <div className="text-xs text-muted">out of 10</div>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-xs text-muted">See breakdown</span>
          <svg
            className={`w-4 h-4 text-muted transition-transform ${expanded ? "rotate-180" : ""}`}
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </div>
      </button>

      {/* Expanded Breakdown */}
      {expanded && (
        <div className="mt-2 p-4 bg-card border border-border rounded-xl space-y-3">
          {categories.map(({ key, label, icon, reviews }) => {
            const value = score[key as keyof SporkScoreType];
            if (typeof value !== "number" || value === 0) return null;

            return (
              <div key={key} className="flex items-center gap-3">
                <span className="text-lg w-6">{icon}</span>
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-sm text-foreground">
                      {label}
                      {reviews && (
                        <span className="text-xs text-muted ml-1">
                          ({reviews.toLocaleString()} reviews)
                        </span>
                      )}
                    </span>
                    <span className={`text-sm font-semibold ${getScoreColor(value)}`}>
                      {value.toFixed(1)}
                    </span>
                  </div>
                  <div className="h-1.5 bg-border rounded-full overflow-hidden">
                    <div
                      className={`h-full ${getScoreBg(value)} rounded-full transition-all`}
                      style={{ width: `${(value / 10) * 100}%` }}
                    />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

// Compact badge version for cards
export function SporkScoreBadge({ score }: { score: SporkScoreType }) {
  const getScoreColor = (value: number) => {
    if (value >= 8.5) return "bg-green-500 text-white";
    if (value >= 7) return "bg-accent text-white";
    if (value >= 5) return "bg-yellow-500 text-white";
    return "bg-red-500 text-white";
  };

  return (
    <div className={`px-2 py-1 rounded-lg text-sm font-bold ${getScoreColor(score.total)}`}>
      {score.total.toFixed(1)}
    </div>
  );
}
