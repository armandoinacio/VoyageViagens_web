import { PackageCreateDto } from "../../application/dtos/packageCreate.dto";
import { Package } from "../../domain/entities/package.entity";

export class PackageMappper{
    static toDomain(data:any):Package{
        return new Package(
            data._id,
            data.title,
            data.destination,
            data.country,
            data.category,
            data.durationDays,
            data.priceEur,
            data.rating,
            data.heroImage,
            data.gallery,
            data.shortDesc,
            data.longDesc,
            data.highlights,
            data.includes,
            data.excludes,
            data.itinerary,
            data.departureDates,
            data.featured,
            data.createdAt,
            data.updatedAt
        )
    }

    static fromDTO(dto:PackageCreateDto):Package{
        return new Package(
            "",
            dto.title,
            dto.destination,
            dto.country,
            dto.category,
            dto.durationDays,
            dto.priceEur,
            dto.rating,
            dto.heroImage,
            dto.gallery,
            dto.shortDesc,
            dto.longDesc,
            dto.highlights,
            dto.includes,
            dto.excludes,
            dto.itinerary,
            dto.departureDates,
            dto.featured,
            new Date(),
            new Date()
        )
    }
}