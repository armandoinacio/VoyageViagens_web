import { Budget } from "../../../domain/entities/budget.entity";
import { BudgetRepositoryImpl } from "../../repo/budget.repositoryImpl";
import { UseCase } from "../generic/UseCase";

export class GetBudgetByIdUseCase extends UseCase<BudgetRepositoryImpl,string,Budget>{
    async execute(data: string):Promise<Budget> {
        return this.repo.getById(data);
    }
  
}