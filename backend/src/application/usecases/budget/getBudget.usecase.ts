import { Budget } from "../../../domain/entities/budget.entity";
import { BudgetRepositoryImpl } from "../../repo/budget.repositoryImpl";
import { UseCase } from "../generic/UseCase";

export class GetBudgetUseCase extends UseCase<BudgetRepositoryImpl,null,Budget[]>{
    async execute():Promise<Budget[]> {
        return this.repo.get();
    }
}