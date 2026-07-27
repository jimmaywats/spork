"use client";

import { useState, FormEvent } from "react";
import { useRouter } from "next/navigation";
import { Button } from "./ui/Button";

interface SearchInputProps {
  initialValue?: string;
  onSearch?: (query: string) => void;
}

export function SearchInput({ initialValue = "", onSearch }: SearchInputProps) {
  const [query, setQuery] = useState(initialValue);
  const router = useRouter();

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;

    if (onSearch) {
      onSearch(query);
    } else {
      const encoded = encodeURIComponent(query);
      router.push(`/results?q=${encoded}`);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="w-full">
      <div className="relative">
        <textarea
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="What are you craving? Try 'Spicy noodles in Chinatown' or 'Cozy Italian near me for a date night'..."
          className="w-full min-h-[120px] p-4 pr-4 pb-16 text-lg rounded-xl border border-border bg-card focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent resize-none placeholder:text-muted"
          onKeyDown={(e) => {
            if (e.key === "Enter" && !e.shiftKey) {
              e.preventDefault();
              handleSubmit(e);
            }
          }}
        />
        <div className="absolute bottom-3 right-3">
          <Button type="submit" size="lg" disabled={!query.trim()}>
            <span className="mr-2">Find Places</span>
            <svg
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
              />
            </svg>
          </Button>
        </div>
      </div>
    </form>
  );
}
