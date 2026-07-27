"use client";

import { useEffect, useRef } from "react";
import mapboxgl from "mapbox-gl";
import { Restaurant } from "@/lib/types";

interface MapViewProps {
  restaurants: Restaurant[];
  center?: { lat: number; lng: number };
  zoom?: number;
  onMarkerClick?: (restaurant: Restaurant) => void;
}

export function MapView({
  restaurants,
  center = { lat: 40.7484, lng: -73.9857 }, // NYC default
  zoom = 12,
  onMarkerClick,
}: MapViewProps) {
  const mapContainer = useRef<HTMLDivElement>(null);
  const map = useRef<mapboxgl.Map | null>(null);
  const markers = useRef<mapboxgl.Marker[]>([]);

  useEffect(() => {
    if (!mapContainer.current || map.current) return;

    const token = process.env.NEXT_PUBLIC_MAPBOX_TOKEN;
    if (!token) {
      console.error("Mapbox token not found");
      return;
    }

    mapboxgl.accessToken = token;

    map.current = new mapboxgl.Map({
      container: mapContainer.current,
      style: "mapbox://styles/mapbox/streets-v12",
      center: [center.lng, center.lat],
      zoom,
    });

    map.current.addControl(new mapboxgl.NavigationControl(), "top-right");

    return () => {
      map.current?.remove();
      map.current = null;
    };
  }, [center, zoom]);

  useEffect(() => {
    if (!map.current) return;

    // Clear existing markers
    markers.current.forEach((marker) => marker.remove());
    markers.current = [];

    // Add new markers
    restaurants.forEach((restaurant) => {
      const el = document.createElement("div");
      el.className = "marker";
      el.style.cssText = `
        width: 32px;
        height: 32px;
        background-color: #F58426;
        border: 3px solid white;
        border-radius: 50%;
        cursor: pointer;
        box-shadow: 0 2px 8px rgba(0,0,0,0.3);
        display: flex;
        align-items: center;
        justify-content: center;
      `;
      el.innerHTML = `
        <svg width="16" height="16" viewBox="0 0 24 24" fill="white">
          <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/>
        </svg>
      `;

      const popup = new mapboxgl.Popup({ offset: 25 }).setHTML(`
        <div style="padding: 8px; min-width: 150px;">
          <strong style="font-size: 14px; display: block; margin-bottom: 4px;">${restaurant.name}</strong>
          <span style="color: #666; font-size: 12px;">${restaurant.cuisineType} • ${restaurant.priceRange}</span>
          <div style="margin-top: 4px; display: flex; align-items: center; gap: 4px;">
            <span style="color: #F58426;">★</span>
            <span style="font-size: 12px; font-weight: 500;">${restaurant.rating.toFixed(1)}</span>
          </div>
        </div>
      `);

      const marker = new mapboxgl.Marker(el)
        .setLngLat([restaurant.coordinates.lng, restaurant.coordinates.lat])
        .setPopup(popup)
        .addTo(map.current!);

      el.addEventListener("click", () => {
        onMarkerClick?.(restaurant);
      });

      markers.current.push(marker);
    });

    // Fit bounds to show all markers
    if (restaurants.length > 0) {
      const bounds = new mapboxgl.LngLatBounds();
      restaurants.forEach((r) => {
        bounds.extend([r.coordinates.lng, r.coordinates.lat]);
      });
      map.current.fitBounds(bounds, { padding: 50, maxZoom: 15 });
    }
  }, [restaurants, onMarkerClick]);

  return (
    <div
      ref={mapContainer}
      className="w-full h-full min-h-[400px] rounded-xl overflow-hidden"
    />
  );
}
