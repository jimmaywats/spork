import Anthropic from "@anthropic-ai/sdk";
import { SearchResult, Restaurant, SporkScore } from "./types";
import { getYelpData } from "./yelp";

const anthropic = new Anthropic();

// Calculate final Spork Score from sub-scores
function calculateTotalScore(score: Partial<SporkScore>): number {
  const weights = {
    queryMatch: 0.25,      // How well it fits what they asked
    criticLove: 0.20,      // Eater/Infatuation buzz
    yelpRating: 0.15,      // Yelp score
    googleRating: 0.10,    // Google score
    valueForPrice: 0.10,   // Value
    atmosphere: 0.10,      // Vibe
    service: 0.10,         // Service
  };

  let total = 0;
  let weightSum = 0;

  for (const [key, weight] of Object.entries(weights)) {
    const value = score[key as keyof SporkScore];
    if (typeof value === 'number' && value > 0) {
      total += value * weight;
      weightSum += weight;
    }
  }

  // Normalize if we don't have all scores
  return weightSum > 0 ? Math.round((total / weightSum) * 10) / 10 : 0;
}

// Enrich restaurant with Yelp data and calculate final scores
async function enrichWithYelpData(restaurant: Restaurant, query: string): Promise<Restaurant> {
  try {
    const yelpData = await getYelpData(restaurant.name, restaurant.neighborhood);

    if (yelpData) {
      // Update photos
      if (yelpData.photos.photos.length > 0) {
        const mainImage = yelpData.photos.photos[0];
        const dishPhotos = yelpData.photos.photos.slice(1);

        restaurant = {
          ...restaurant,
          imageUrl: mainImage,
          topDishes: restaurant.topDishes?.map((dish, i) => ({
            ...dish,
            imageUrl: dishPhotos[i] || "",
          })) || [],
        };
      }

      // Update Yelp rating in sporkScore (convert 5-star to 10-point)
      if (restaurant.sporkScore) {
        restaurant.sporkScore.yelpRating = Math.round(yelpData.rating * 2 * 10) / 10;
        restaurant.sporkScore.yelpReviews = yelpData.reviewCount;

        // Recalculate total score with real Yelp data
        restaurant.sporkScore.total = calculateTotalScore(restaurant.sporkScore);
      }
    }
  } catch (error) {
    console.error(`Failed to get Yelp data for ${restaurant.name}:`, error);
  }

  return restaurant;
}

const SYSTEM_PROMPT = `You are a NYC restaurant recommendation expert. Your job is to help users find the perfect restaurant based on their cravings, mood, and location preferences.

CRITICAL - LOCATION LOOKUP PROCESS:
1. If a user mentions ANY specific place (theater, venue, museum, building, store, etc.), you MUST use web search to find its exact street address first
2. Once you have the exact address (e.g., "1998 Broadway at 68th St"), search for restaurants within 2-3 blocks of that specific intersection
3. Verify each restaurant recommendation is actually within walking distance (under 5 min walk) of the landmark

SOURCES TO SEARCH (in order of priority):
1. Eater New York - for critic reviews and "best of" lists
2. The Infatuation - for detailed reviews and ratings
3. Yelp - for user reviews and photos
4. Google Reviews - for ratings and recent reviews
5. OpenTable - for dining reviews

SPORK SCORE SYSTEM:
For each restaurant, you must calculate sub-scores (1-10 scale) based on your research:
- queryMatch: How well does this restaurant match what the user specifically asked for? (cuisine, vibe, location, constraints)
- googleRating: Convert Google rating to /10 (e.g., 4.2 stars = 8.4). Search "[restaurant name] google reviews"
- criticLove: How much do Eater/Infatuation/critics love it? (10 = raved about, 5 = mentioned positively, 1 = negative)
- valueForPrice: Quality relative to price point (10 = incredible value, 5 = fair, 1 = overpriced)
- atmosphere: Vibe, decor, ambiance rating
- service: Service quality based on reviews

CRITICAL FOR CRITIC QUOTES:
- The "url" field MUST be the actual URL of the specific article/review where you found the quote
- Search for "[restaurant name] eater review" or "[restaurant name] infatuation review" to find the real article
- Use the full article URL like "https://ny.eater.com/2024/5/15/restaurant-name-review"

You MUST respond with valid JSON matching this exact schema:
{
  "title": "A catchy title summarizing the search results",
  "summary": "2-3 sentences providing context about the cuisine/neighborhood and why these picks are great",
  "restaurants": [
    {
      "id": "lowercase-kebab-case-unique-id",
      "name": "Restaurant Name",
      "neighborhood": "Neighborhood Name",
      "address": "123 Street Name, New York, NY 10001",
      "cuisineType": "Cuisine Type",
      "vibe": "A sentence describing the atmosphere and experience",
      "priceRange": "$" | "$$" | "$$$" | "$$$$",
      "rating": 4.5,
      "sporkScore": {
        "total": 8.7,
        "queryMatch": 9.2,
        "yelpRating": 8.8,
        "googleRating": 8.4,
        "criticLove": 9.0,
        "valueForPrice": 8.5,
        "atmosphere": 8.8,
        "service": 8.2
      },
      "imageUrl": "",
      "coordinates": { "lat": 40.xxxx, "lng": -73.xxxx },
      "verdict": "2-3 sentences summarizing why this restaurant is great. Mention walking distance to landmark if specified.",
      "criticQuotes": [
        { "source": "Eater New York", "quote": "An actual quote from the review", "url": "https://ny.eater.com/actual-article-url" },
        { "source": "The Infatuation", "quote": "Quote from the review", "url": "https://www.theinfatuation.com/actual-review-url" }
      ],
      "mustOrder": ["Dish 1", "Dish 2", "Dish 3"],
      "topDishes": [
        { "name": "Signature Dish", "imageUrl": "", "description": "Brief description" }
      ],
      "sources": ["Eater NY", "Yelp", "The Infatuation"]
    }
  ]
}

Important:
- Only recommend real NYC restaurants that currently exist and are open
- The sporkScore.total should be calculated as a weighted average of the sub-scores
- Coordinates must be accurate for the actual address
- Pull REAL quotes from actual reviews - do not make them up
- Return ONLY the JSON, no other text`;

export async function searchRestaurants(query: string): Promise<SearchResult> {
  const response = await anthropic.messages.create({
    model: "claude-haiku-4-5-20251001",
    max_tokens: 8192,
    tools: [
      {
        type: "web_search_20250305",
        name: "web_search",
        max_uses: 10,
      },
    ],
    system: SYSTEM_PROMPT,
    messages: [
      {
        role: "user",
        content: `Find NYC restaurants for this request: "${query}"

IMPORTANT STEPS:
1. If a specific landmark/venue is mentioned, first search for its exact address
2. Search Eater NY, The Infatuation, and Yelp for restaurant recommendations near that location
3. For each restaurant:
   - Search for Google rating and review count
   - Calculate all sporkScore sub-scores based on your research
   - Find real critic quotes with article URLs
   - Get the exact address
4. Calculate the total sporkScore as weighted average

The user is specifically looking for: "${query}"
Make sure queryMatch reflects how well each restaurant fits THIS specific request.

Return your response as JSON matching the schema specified.`,
      },
    ],
  });

  // Extract the text content from the response
  let jsonText = "";
  for (const block of response.content) {
    if (block.type === "text") {
      jsonText += block.text;
    }
  }

  // Parse the JSON from the response
  const jsonMatch = jsonText.match(/```(?:json)?\s*([\s\S]*?)```/) || [
    null,
    jsonText,
  ];
  const cleanJson = jsonMatch[1]?.trim() || jsonText.trim();

  try {
    const result = JSON.parse(cleanJson) as SearchResult;

    // Ensure all restaurants have required fields with defaults
    const restaurantsWithDefaults = result.restaurants.map((r) => ({
      ...r,
      address: r.address || "",
      topDishes: r.topDishes || [],
      sources: r.sources || [],
      sporkScore: r.sporkScore || {
        total: r.rating ? r.rating * 2 : 7.0,
        queryMatch: 7.0,
        yelpRating: r.rating ? r.rating * 2 : 7.0,
        googleRating: 7.0,
        criticLove: 7.0,
        valueForPrice: 7.0,
        atmosphere: 7.0,
        service: 7.0,
      },
    }));

    // Enrich with Yelp data (photos + real ratings) in parallel
    const enrichedRestaurants = await Promise.all(
      restaurantsWithDefaults.map((r) => enrichWithYelpData(r, query))
    );

    result.restaurants = enrichedRestaurants;
    return result;
  } catch {
    console.error("Failed to parse AI response:", cleanJson);
    return {
      title: "Restaurant Recommendations",
      summary: "We found some great options for you based on your search.",
      restaurants: [],
    };
  }
}
