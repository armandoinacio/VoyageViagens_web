import { Category } from "../../../domain/entities/categories.entity"
import { CategoryRepositoryImpl } from "../../repo/category.repositoryImpl"
export class GetCategoriesUseCase{
    constructor(public repo:CategoryRepositoryImpl){}
    async execute():Promise<Category[]>{
        return await this.repo.get()
    }
}