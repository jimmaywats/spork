"use client";

import { useParams, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { Restaurant } from "@/lib/types";
import { RestaurantDetail } from "@/components/RestaurantDetail";
import { Button } from "@/components/ui/Button";

export default function RestaurantPage() {
  const params = useParams();
  const router = useRouter();
  const [restaurant, setRestaurant] = useState<Restaurant | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const id = params.id as string;

    // Try to get restaurant from session storage for client-only hydration
    const stored = sessionStorage.getItem(`restaurant-${id}`);

    if (stored) {
      try {
        // eslint-disable-next-line react-hooks/set-state-in-effect
        setRestaurant(JSON.parse(stored));
      } catch {
        // Invalid data, redirect home
        router.push("/");
      }
    } else {
      // No data found, redirect to home
      router.push("/");
    }

    setLoading(false);
  }, [params.id, router]);

  if (loading) {
    return (
      <div className="min-h-screen bg-background">
        <div className="h-64 md:h-80 bg-border animate-pulse" />
        <div className="max-w-3xl mx-auto px-4 py-6 space-y-6">
          <div className="grid grid-cols-2 gap-4">
            <div className="h-24 bg-border rounded-xl animate-pulse" />
            <div className="h-24 bg-border rounded-xl animate-pulse" />
          </div>
          <div className="h-32 bg-border rounded-xl animate-pulse" />
          <div className="h-48 bg-border rounded-xl animate-pulse" />
        </div>
      </div>
    );
  }

  if (!restaurant) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">Restaurant not found</h1>
          <Button onClick={() => router.push("/")}>Back to Home</Button>
        </div>
      </div>
    );
  }

  return <RestaurantDetail restaurant={restaurant} />;
}
