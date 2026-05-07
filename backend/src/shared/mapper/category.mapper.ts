
import { CategoryCreateDTO } from "../../application/dtos/categoryCreate.dto";
import { Category } from "../../domain/entities/categories.entity";

export class CategoryMapper {
    public static toDomain(raw: any): Category {
        return new Category(
            raw._id,
            raw.label,
            raw.img,
            raw.createdAt,
            raw.updatedAt
        );
    }

    public static fromDTO(dto: CategoryCreateDTO): Category {
        return new Category(
            "",
            dto.label,
            dto.img,          
            new Date(),
            new Date()
        );
    }
}