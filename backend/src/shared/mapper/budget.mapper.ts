import { BudgetCreateDTO } from "../../application/dtos/budgetCreate.dto";
import { Budget } from "../../domain/entities/budget.entity";

export class BudgetMapper{
    static toEntity(budget:any):Budget{
        return new Budget(
            budget._id,
            budget.name,
            budget.email,
            budget.destination,
            budget.phone,
            budget.travel_date,
            budget.budget,
            budget.message,
            budget.travelers,
            budget.segment,
            budget.created_at,
            budget.updated_at
        )
    }

    static fromDTO(budgetDTO:BudgetCreateDTO):Budget{
        return {
            id:"",
            name: budgetDTO.name,
            email: budgetDTO.email,
            destination: budgetDTO.destination,
            phone: budgetDTO.phone,
            travel_date: budgetDTO.travel_date,
            budget: budgetDTO.budget,
            message: budgetDTO.message,
            travelers: budgetDTO.travelers,
            segment: budgetDTO.segment,
            created_at: new Date(),
            updated_at: new Date()

        }
    }
}