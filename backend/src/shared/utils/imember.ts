import { Document } from "mongoose";


export interface IMember extends Document {
    name:string,
    photo:string,
    role:string,
    specialty:string,
    phone:string,
    email:string, 
    languages:string[],
    bio:string,
    created_at: Date;
    updated_at: Date;   
}