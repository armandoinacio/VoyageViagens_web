import { Budget } from "../../../domain/entities/budget.entity"
import { BudgetMapper } from "../../../shared/mapper/budget.mapper";
import { BudgetCreateDTO } from "../../dtos/budgetCreate.dto";
import { BudgetRepositoryImpl } from "../../repo/budget.repositoryImpl"
import { UseCase } from "../generic/UseCase"

export class CreateBudgetUseCase extends UseCase<BudgetRepositoryImpl,BudgetCreateDTO,Budget> {
    async execute(data: BudgetCreateDTO):Promise<Budget> {
        const budget=BudgetMapper.fromDTO(data);
        const result=this.repo.create(budget);
        
         
        return result;
           
    }
  
}