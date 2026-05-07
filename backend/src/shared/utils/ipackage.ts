import { Document } from "mongoose";
import { Itinerary } from "../../domain/entities/itinerary";

export interface IPackage extends Document{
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
    itinerary: Itinerary[];
    departureDates: Date[];
    featured: boolean;
    created_at: Date;
    updated_at: Date;
}