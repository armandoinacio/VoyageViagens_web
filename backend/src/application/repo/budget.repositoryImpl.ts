import { Budget } from "../../domain/entities/budget.entity";
import { BudgetRepository } from "../../domain/repositories/budget.repository";
import { BudgetDataSource } from "../../infrastructure/data/repo/budget.datasource";

export class BudgetRepositoryImpl implements BudgetRepository{
    constructor(public repo:BudgetDataSource){}
    async create(data: Budget): Promise<Budget> {
        return await this.repo.create(data);
    }
    async get(): Promise<Budget[]> {
        return await this.repo.get();
    }
    async getById(data: string): Promise<Budget> {
        return await this.repo.getById(data);
    }
    async update(data: Budget): Promise<Budget> {
        return await this.repo.update(data);
    }
    async delete(id: string): Promise<Boolean> {
       return await this.repo.delete(id);
    }
    
}