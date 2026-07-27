"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Restaurant } from "@/lib/types";
import { proxyImageUrl } from "@/lib/image";
import { Button } from "./ui/Button";
import { Card, CardContent } from "./ui/Card";
import { Tag } from "./ui/Tag";
import { CriticQuote } from "./CriticQuote";
import { SporkScore } from "./SporkScore";

interface RestaurantDetailProps {
  restaurant: Restaurant;
}

function DishCard({ dish }: { dish: { name: string; imageUrl: string; description?: string } }) {
  const [error, setError] = useState(false);

  return (
    <div className="space-y-2">
      <div className="relative aspect-square rounded-lg overflow-hidden bg-border">
        {dish.imageUrl && !error ? (
          <img
            src={proxyImageUrl(dish.imageUrl)}
            alt={dish.name}
            className="w-full h-full object-cover"
            onError={() => setError(true)}
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            <svg className="w-8 h-8 text-muted" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
          </div>
        )}
      </div>
      <div>
        <p className="text-sm font-medium truncate">{dish.name}</p>
        {dish.description && (
          <p className="text-xs text-muted truncate">{dish.description}</p>
        )}
      </div>
    </div>
  );
}

export function RestaurantDetail({ restaurant }: RestaurantDetailProps) {
  const router = useRouter();
  const [heroError, setHeroError] = useState(false);

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Image */}
      <div className="relative h-64 md:h-80 w-full">
        {restaurant.imageUrl && !heroError ? (
          <img
            src={proxyImageUrl(restaurant.imageUrl)}
            alt={restaurant.name}
            className="w-full h-full object-cover"
            onError={() => setHeroError(true)}
          />
        ) : (
          <div className="w-full h-full bg-border flex items-center justify-center">
            <svg
              className="w-16 h-16 text-muted"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1.5}
                d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
              />
            </svg>
          </div>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
        <button
          onClick={() => router.back()}
          className="absolute top-4 left-4 p-2 bg-white/90 backdrop-blur-sm rounded-full hover:bg-white transition-colors"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
        </button>
        <div className="absolute bottom-4 left-4 right-4 text-white">
          <h1 className="text-2xl md:text-3xl font-bold">{restaurant.name}</h1>
          <div className="flex items-center gap-2 mt-1 text-white/90">
            <span>{restaurant.cuisineType}</span>
            <span>•</span>
            <span>{restaurant.neighborhood}</span>
          </div>
          {restaurant.address && (
            <div className="text-sm text-white/75 mt-1">{restaurant.address}</div>
          )}
        </div>
      </div>

      <div className="max-w-3xl mx-auto px-4 py-6 space-y-6">
        {/* Spork Score */}
        {restaurant.sporkScore && (
          <SporkScore score={restaurant.sporkScore} />
        )}

        {/* Price Range */}
        <div className="flex items-center gap-4">
          <Card className="flex-1">
            <CardContent className="text-center py-3">
              <div className="text-2xl font-bold text-accent">{restaurant.priceRange}</div>
              <div className="text-sm text-muted">Price Range</div>
            </CardContent>
          </Card>
        </div>

        {/* Vibe */}
        <Card>
          <CardContent>
            <h2 className="text-sm font-medium text-muted uppercase tracking-wide mb-2">The Vibe</h2>
            <p className="text-foreground">{restaurant.vibe}</p>
          </CardContent>
        </Card>

        {/* The Verdict */}
        <div>
          <h2 className="text-lg font-semibold mb-3">The Verdict</h2>
          <Card className="bg-accent/5 border-accent/20">
            <CardContent>
              <p className="text-foreground leading-relaxed">{restaurant.verdict}</p>
            </CardContent>
          </Card>
        </div>

        {/* Top Dishes with Photos - only show dishes that have images */}
        {restaurant.topDishes && restaurant.topDishes.some(d => d.imageUrl) && (
          <div>
            <h2 className="text-lg font-semibold mb-3">Top Dishes</h2>
            <div className="grid grid-cols-3 gap-3">
              {restaurant.topDishes
                .filter(dish => dish.imageUrl)
                .map((dish, index) => (
                  <DishCard key={index} dish={dish} />
                ))}
            </div>
          </div>
        )}

        {/* Must Order Tags */}
        {restaurant.mustOrder.length > 0 && (
          <div>
            <h2 className="text-lg font-semibold mb-3">Must Order</h2>
            <div className="flex flex-wrap gap-2">
              {restaurant.mustOrder.map((dish) => (
                <Tag key={dish} variant="primary" className="text-sm py-1.5 px-3">
                  {dish}
                </Tag>
              ))}
            </div>
          </div>
        )}

        {/* What Critics Say */}
        {restaurant.criticQuotes.length > 0 && (
          <div>
            <h2 className="text-lg font-semibold mb-3">What Critics Say</h2>
            <div className="space-y-3">
              {restaurant.criticQuotes.map((quote, index) => (
                <CriticQuote key={index} quote={quote} />
              ))}
            </div>
          </div>
        )}

        {/* Sources */}
        {restaurant.sources && restaurant.sources.length > 0 && (
          <div className="pt-4 border-t border-border">
            <p className="text-xs text-muted">
              Sources: {restaurant.sources.join(" • ")}
            </p>
          </div>
        )}

        {/* Action Buttons */}
        <div className="flex gap-3 pt-4">
          <Button
            variant="secondary"
            className="flex-1"
            onClick={() => {
              const { lat, lng } = restaurant.coordinates;
              window.open(
                `https://www.google.com/maps/search/?api=1&query=${lat},${lng}`,
                "_blank"
              );
            }}
          >
            <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
            Get Directions
          </Button>
        </div>
      </div>
    </div>
  );
}
