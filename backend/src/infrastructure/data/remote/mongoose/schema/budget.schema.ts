import { Schema } from "mongoose";
import { IBudget } from "../../../../../shared/utils/ibudget";

export const BudgetSchema = new Schema<IBudget>({
    name: { type: String, required: true },
    email: { type: String, required: true },
    destination: { type: String, required: true },
    phone: { type: String, required: true },
    travel_date: { type: String, required: true },
    budget: { type: String, required: true },
    message: { type: String, required: true },
    travelers:{type:String,required:true},
    segment:{type:String,required:true},
    created_at: { type: Date, default: Date.now },
    updated_at: { type: Date, default: Date.now }
})