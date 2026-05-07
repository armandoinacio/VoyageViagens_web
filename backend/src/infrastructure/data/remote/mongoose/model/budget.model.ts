import { model } from "mongoose";
import { IBudget } from "../../../../../shared/utils/ibudget";
import { BudgetSchema } from "../schema/budget.schema";
export const BudgetModel=model<IBudget>("budget",BudgetSchema)