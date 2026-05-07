import { ICategory } from "../../../../../shared/utils/icategory";
import { Schema } from "mongoose";

export const categorySchema=new Schema<ICategory>({
    label:{type:String, required:true},
    img:{type:String,required:true},
    created_at:{type:Date,default:Date.now},
    updated_at:{type:Date,default:Date.now}
})