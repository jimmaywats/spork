"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Restaurant } from "@/lib/types";
import { proxyImageUrl } from "@/lib/image";
import { Card } from "./ui/Card";
import { Tag } from "./ui/Tag";
import { SporkScoreBadge } from "./SporkScore";

interface RestaurantCardProps {
  restaurant: Restaurant;
}

export function RestaurantCard({ restaurant }: RestaurantCardProps) {
  const router = useRouter();
  const [imgError, setImgError] = useState(false);

  const handleClick = () => {
    sessionStorage.setItem(`restaurant-${restaurant.id}`, JSON.stringify(restaurant));
    router.push(`/restaurant/${restaurant.id}`);
  };

  return (
    <Card hover onClick={handleClick} className="overflow-hidden">
      <div className="relative h-48 w-full">
        {restaurant.imageUrl && !imgError ? (
          <img
            src={proxyImageUrl(restaurant.imageUrl)}
            alt={restaurant.name}
            className="w-full h-full object-cover"
            onError={() => setImgError(true)}
          />
        ) : (
          <div className="w-full h-full bg-border flex items-center justify-center">
            <svg
              className="w-12 h-12 text-muted"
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
        <div className="absolute top-3 right-3 flex gap-2">
          {restaurant.sporkScore && (
            <SporkScoreBadge score={restaurant.sporkScore} />
          )}
          <span className="px-2 py-1 bg-white/90 backdrop-blur-sm rounded-lg text-sm font-semibold">
            {restaurant.priceRange}
          </span>
        </div>
      </div>
      <div className="p-4 space-y-2">
        <div className="flex items-start justify-between gap-2">
          <h3 className="font-semibold text-lg leading-tight">{restaurant.name}</h3>
          <div className="flex items-center gap-1 shrink-0">
            <svg
              className="w-4 h-4 text-accent fill-current"
              viewBox="0 0 20 20"
            >
              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
            </svg>
            <span className="text-sm font-medium">{restaurant.rating.toFixed(1)}</span>
          </div>
        </div>
        <div className="flex items-center gap-2 text-sm text-muted">
          <span>{restaurant.cuisineType}</span>
          <span>•</span>
          <span>{restaurant.neighborhood}</span>
        </div>
        {restaurant.address && (
          <p className="text-xs text-muted truncate">{restaurant.address}</p>
        )}
        <p className="text-sm text-muted line-clamp-2">{restaurant.vibe}</p>
        {restaurant.mustOrder.length > 0 && (
          <div className="flex flex-wrap gap-1 pt-1">
            {restaurant.mustOrder.slice(0, 2).map((dish) => (
              <Tag key={dish} variant="primary" className="text-xs">
                {dish}
              </Tag>
            ))}
            {restaurant.mustOrder.length > 2 && (
              <Tag className="text-xs">+{restaurant.mustOrder.length - 2} more</Tag>
            )}
          </div>
        )}
      </div>
    </Card>
  );
}
