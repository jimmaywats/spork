const YELP_API_KEY = process.env.YELP_API_KEY;
const YELP_API_BASE = "https://api.yelp.com/v3";

interface YelpBusiness {
  id: string;
  name: string;
  image_url: string;
  photos?: string[];
  coordinates: {
    latitude: number;
    longitude: number;
  };
  location: {
    address1: string;
    city: string;
    state: string;
    zip_code: string;
  };
  rating: number;
  price?: string;
  categories: Array<{ alias: string; title: string }>;
}

interface YelpSearchResponse {
  businesses: YelpBusiness[];
}

interface YelpBusinessDetails {
  id: string;
  name: string;
  image_url: string;
  photos: string[];
  coordinates: {
    latitude: number;
    longitude: number;
  };
  location: {
    address1: string;
    city: string;
    state: string;
    zip_code: string;
  };
  rating: number;
  price?: string;
}

export async function searchYelpBusiness(name: string, location: string = "New York, NY"): Promise<YelpBusiness | null> {
  if (!YELP_API_KEY) {
    console.error("YELP_API_KEY not set");
    return null;
  }

  try {
    const params = new URLSearchParams({
      term: name,
      location: location,
      limit: "1",
    });

    const response = await fetch(`${YELP_API_BASE}/businesses/search?${params}`, {
      headers: {
        Authorization: `Bearer ${YELP_API_KEY}`,
      },
    });

    if (!response.ok) {
      console.error("Yelp search failed:", response.status);
      return null;
    }

    const data: YelpSearchResponse = await response.json();
    return data.businesses[0] || null;
  } catch (error) {
    console.error("Yelp search error:", error);
    return null;
  }
}

export async function getYelpBusinessDetails(businessId: string): Promise<YelpBusinessDetails | null> {
  if (!YELP_API_KEY) {
    console.error("YELP_API_KEY not set");
    return null;
  }

  try {
    const response = await fetch(`${YELP_API_BASE}/businesses/${businessId}`, {
      headers: {
        Authorization: `Bearer ${YELP_API_KEY}`,
      },
    });

    if (!response.ok) {
      console.error("Yelp details failed:", response.status);
      return null;
    }

    return await response.json();
  } catch (error) {
    console.error("Yelp details error:", error);
    return null;
  }
}

export interface YelpPhotos {
  mainImage: string;
  photos: string[];
}

export interface YelpData {
  photos: YelpPhotos;
  rating: number;        // 1-5 scale
  reviewCount: number;
  price?: string;        // $, $$, $$$, $$$$
}

export async function getYelpData(restaurantName: string, neighborhood?: string): Promise<YelpData | null> {
  const location = neighborhood ? `${neighborhood}, New York, NY` : "New York, NY";

  // First search for the business
  const business = await searchYelpBusiness(restaurantName, location);
  if (!business) return null;

  // Get detailed info with more photos
  const details = await getYelpBusinessDetails(business.id);

  let photos: YelpPhotos;

  if (details && details.photos && details.photos.length > 0) {
    photos = {
      mainImage: details.photos[0],
      photos: details.photos,
    };
  } else if (business.image_url) {
    photos = {
      mainImage: business.image_url,
      photos: [business.image_url],
    };
  } else {
    photos = { mainImage: "", photos: [] };
  }

  return {
    photos,
    rating: details?.rating || business.rating || 0,
    reviewCount: (details as any)?.review_count || (business as any)?.review_count || 0,
    price: details?.price || business.price,
  };
}

// Keep old function for backwards compatibility
export async function getYelpPhotos(restaurantName: string, neighborhood?: string): Promise<YelpPhotos | null> {
  const data = await getYelpData(restaurantName, neighborhood);
  return data?.photos || null;
}
