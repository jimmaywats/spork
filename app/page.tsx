import { SearchInput } from "@/components/SearchInput";
import { SuggestionChips } from "@/components/SuggestionChips";
import { RecentSearches } from "@/components/RecentSearches";

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card">
        <div className="max-w-4xl mx-auto px-4 py-4">
          <div className="flex items-center gap-2">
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
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-4xl mx-auto px-4 py-12">
        <div className="text-center mb-8">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            What are you <span className="text-accent">craving</span>?
          </h1>
          <p className="text-lg text-muted max-w-xl mx-auto">
            Tell us what you&apos;re in the mood for and we&apos;ll find the perfect NYC spot,
            powered by real reviews from Eater, Infatuation, and more.
          </p>
        </div>

        <div className="space-y-8">
          {/* Search Input */}
          <SearchInput />

          {/* Suggestion Chips */}
          <div className="space-y-3">
            <h3 className="text-sm font-medium text-muted uppercase tracking-wide">
              Try something like
            </h3>
            <SuggestionChips />
          </div>

          {/* Recent Searches */}
          <RecentSearches />
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-border mt-auto">
        <div className="max-w-4xl mx-auto px-4 py-6 text-center text-sm text-muted">
          <p>
            Powered by AI • Reviews from Eater, The Infatuation, and local critics
          </p>
        </div>
      </footer>
    </div>
  );
}
