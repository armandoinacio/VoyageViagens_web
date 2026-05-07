import { Schema } from "mongoose";
import { IPackage } from "../../../../../shared/utils/ipackage";


export const packageSchema=new Schema<IPackage>({
    title:{type:String,required:true},
    destination:{type:String,required:true},
    country:{type:String,required:true},
    category:{type:String,required:true},
    durationDays:{type:Number,required:true},
    priceEur:{type:Number,required:true},
    rating:{type:Number,required:true},
    heroImage:{type:String,required:true},
    gallery:[{type:String}],
    shortDesc:{type:String,required:true},
    longDesc:{type:String,required:true},
    highlights:[{type:String}],
    includes:[{type:String}],
    excludes:[{type:String}],
    itinerary:[{
        day:{type:Number,required:true},
        title:{type:String,required:true},
        desc:{type:String,required:true}
    }],
    departureDates:[{type:Date}],
    featured:{type:Boolean,default:false}
})