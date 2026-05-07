import { Document } from "mongoose";

export interface IBudget extends Document {
    name: string,
    email:string,
    destination:string,
    phone:string,
    travel_date:string,
    budget:string,
    message:string,
    travelers:string,
    segment:string,
    created_at:Date,
    updated_at:Date
}