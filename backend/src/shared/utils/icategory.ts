import { Document } from "mongoose";
export interface ICategory extends Document {
    id:string,
    label:string,
    img:string,
    created_at: Date;
    updated_at: Date; 
}