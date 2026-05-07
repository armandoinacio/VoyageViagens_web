
import { CategoryRepositoryImpl } from "../../repo/category.repositoryImpl"
import { Category } from "../../../domain/entities/categories.entity"
import { CategoryCreateDTO } from "../../dtos/categoryCreate.dto"
import { CategoryMapper } from "../../../shared/mapper/category.mapper"
export class CreateCategoryUseCase {
    constructor(
        private categoryRepository:CategoryRepositoryImpl
    ){}

    async execute(data:CategoryCreateDTO):Promise<Category>{
        const newMember=CategoryMapper.fromDTO(data)
        return await this.categoryRepository.create(newMember)
    }
}