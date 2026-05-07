import { Schema } from "mongoose";
import { IMember } from "../../../../../shared/utils/imember";

export const MemberSchema=new Schema<IMember>({
    name:{type:String,required:true},
    photo:{type:String,required:true},
    role:{type:String,required:true},
    specialty:{type:String,required:true},
    phone:{type:String,required:true},
    email:{type:String,required:true},   
    languages:[{type:String,required:true}],
    bio:{type:String,required:true},
    created_at:{type:Date,default:Date.now},
    updated_at:{type:Date,default:Date.now}
})