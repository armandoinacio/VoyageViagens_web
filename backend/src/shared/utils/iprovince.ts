import { Document } from "mongoose";

export interface IProvince extends Document {   
    name: string;
    created_at: Date;
}