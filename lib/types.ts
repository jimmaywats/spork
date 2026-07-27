export interface CriticQuote {
  source: string;
  quote: string;
  url?: string;
}

export interface Dish {
  name: string;
  imageUrl: string;
  description?: string;
}

export interface SporkScore {
  total: number;           // 1-10 overall Spork Score
  queryMatch: number;      // How well it matches what user asked for
  yelpRating: number;      // Yelp converted to /10
  yelpReviews?: number;    // Number of Yelp reviews
  googleRating: number;    // Google converted to /10
  googleReviews?: number;  // Number of Google reviews
  criticLove: number;      // Eater/Infatuation sentiment
  valueForPrice: number;   // Bang for buck
  atmosphere: number;      // Vibe/ambiance
  service: number;         // Service quality
}

export interface Restaurant {
  id: string;
  name: string;
  neighborhood: string;
  address: string;
  cuisineType: string;
  vibe: string;
  priceRange: string;
  rating: number;
  sporkScore: SporkScore;
  imageUrl: string;
  coordinates: { lat: number; lng: number };
  verdict: string;
  criticQuotes: CriticQuote[];
  mustOrder: string[];
  topDishes: Dish[];
  sources: string[];
}

export interface SearchResult {
  title: string;
  summary: string;
  restaurants: Restaurant[];
}

export interface SearchRequest {
  query: string;
}
