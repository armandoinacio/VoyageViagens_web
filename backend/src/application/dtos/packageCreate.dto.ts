export interface PackageCreateDto {
    title: string;
    destination: string;
    country: string;
    category: string;
    durationDays: number;
    priceEur: number;
    rating: number;
    heroImage: string;
    gallery: string[];
    shortDesc: string;
    longDesc: string;
    highlights: string[];
    includes: string[];
    excludes: string[];
    itinerary: {
        day: number;
        title: string;
        desc: string;
      }[];
    departureDates: Date[];
    featured: boolean;
}