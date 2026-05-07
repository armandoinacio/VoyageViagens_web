import { Category } from "../../../domain/entities/categories.entity"
import { CategoryRepositoryImpl } from "../../repo/category.repositoryImpl"
export class UpdateCategoryUseCase{
    constructor(public repo:CategoryRepositoryImpl){}
    async execute(data:Category):Promise<Category>{
        return await this.repo.update(data)
    }
}