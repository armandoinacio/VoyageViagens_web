import { categorySchema } from "../schema/category.schema";
import { ICategory } from "../../../../../shared/utils/icategory";
import { model } from "mongoose";
export const categoryModel= model<ICategory>("category",categorySchema)