import { Budget } from "../../../domain/entities/budget.entity";
import { BudgetRepository } from "../../../domain/repositories/budget.repository";
import { BudgetMapper } from "../../../shared/mapper/budget.mapper";
import { BudgetModel } from "../remote/mongoose/model/budget.model";
export class BudgetDataSource implements BudgetRepository{
    async create(data: Budget): Promise<Budget> {
        try {
           const budget=await BudgetModel.create(data)
           return BudgetMapper.toEntity(budget)
        } catch (error) {
            console.log("erro ao criar orcamento",error)
            throw error;
        }
    }
    async get(): Promise<Budget[]> {
        try {
            const budgets=await BudgetModel.find()
            return budgets.map(BudgetMapper.toEntity)
        } catch (error) {
            console.log("erro ao buscar orcamentos",error)
            throw error;
        }
    }
    async getById(data: string): Promise<Budget> {
        try {
            const budget=await BudgetModel.findById(data)
            return BudgetMapper.toEntity(budget);
        } catch (error) {
            console.log(`erro ao buscar orcamento com id:${data}`,error)
            throw error;
        }
    }
    async update(data: Budget): Promise<Budget> {
        try {
            return BudgetMapper.toEntity(await BudgetModel.findByIdAndUpdate({id:data.id},data))
        } catch (error) {
            console.log(`erro ao actualizar orcamento com id:${data.id}`,error)
            throw error;
        }
    }
    async delete(id: string): Promise<Boolean> {
       try {
        const budget=await BudgetModel.findByIdAndDelete(id)
        if (!budget) {
            throw new Error("orcamento não encontrado");
        }
        return true;
       } catch (error) {
        console.log(`erro ao buscar orcamento com id:${id}`,error)
        throw error; 
       }
    }

}