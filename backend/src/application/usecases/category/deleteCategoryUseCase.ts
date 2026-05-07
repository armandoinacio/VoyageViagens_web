import { CategoryRepositoryImpl } from "../../repo/category.repositoryImpl"

export class DeleteCategoryUseCase{
    constructor(public repo:CategoryRepositoryImpl){}
    async execute(id:string):Promise<Boolean>{
        return await this.repo.delete(id)
    }
}