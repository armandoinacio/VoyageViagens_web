import { Category } from "../../domain/entities/categories.entity";
import { CategoryRepository } from "../../domain/repositories/category.repository";
import { CategoryDataSource } from "../../infrastructure/data/repo/category.datasource";

export class CategoryRepositoryImpl implements CategoryRepository{
    constructor(public repo:CategoryDataSource){}
    async create(data: Category): Promise<Category> {
        return await this.repo.create(data)
    }
    async get(): Promise<Category[]> {
        return await this.repo.get()
    }
    async getById(data: string): Promise<Category> {
        return await this.repo.getById(data)
    }
    async update(data: Category): Promise<Category> {
        return await this.repo.update(data)
    }
    async delete(id: string): Promise<Boolean> {
        return await this.repo.delete(id)
    }
    
}