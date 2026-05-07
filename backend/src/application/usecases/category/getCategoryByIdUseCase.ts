import { Category } from "../../../domain/entities/categories.entity";
import { CategoryRepositoryImpl } from "../../repo/category.repositoryImpl";

export class GetCategoryByIdUseCase{
    constructor(public repo:CategoryRepositoryImpl){}
    async execute(id:string):Promise<Category>{
        return await this.repo.getById(id)
    }
}