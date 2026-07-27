"use client";

import { useRouter } from "next/navigation";

const suggestions = [
  "Spicy noodles in Chinatown",
  "Cozy Italian for date night",
  "Best pizza in Brooklyn",
  "Fresh sushi near me",
  "Late night tacos",
  "Brunch with outdoor seating",
  "Michelin-worthy under $50",
  "Vegetarian-friendly in the Village",
];

export function SuggestionChips() {
  const router = useRouter();

  const handleClick = (suggestion: string) => {
    router.push(`/results?q=${encodeURIComponent(suggestion)}`);
  };

  return (
    <div className="flex flex-wrap gap-2">
      {suggestions.map((suggestion) => (
        <button
          key={suggestion}
          onClick={() => handleClick(suggestion)}
          className="px-4 py-2 text-sm rounded-full border border-border bg-card hover:bg-accent hover:text-white hover:border-accent transition-colors"
        >
          {suggestion}
        </button>
      ))}
    </div>
  );
}
