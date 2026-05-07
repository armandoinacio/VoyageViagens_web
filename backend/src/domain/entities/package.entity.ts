import { Itinerary } from "./itinerary";

export class Package {
    constructor(
      public readonly id: string,
      public title: string,
      public destination: string,
      public country: string,
      public category: string,
      public durationDays: number,
      public priceEur: number,
      public rating: number,
      public heroImage: string,
      public gallery: string[],
      public shortDesc: string,
      public longDesc: string,
      public highlights: string[],
      public includes: string[],
      public excludes: string[],
      public itinerary: Itinerary[],
      public departureDates: Date[],
      public featured: boolean,
      public createdAt?: Date,
      public updatedAt?: Date
    ) {}
  }