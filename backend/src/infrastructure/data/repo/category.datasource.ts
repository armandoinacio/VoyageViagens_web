import { Category } from "../../../domain/entities/categories.entity";
import { CategoryRepository } from "../../../domain/repositories/category.repository";
import { CategoryMapper } from "../../../shared/mapper/category.mapper";
import { categoryModel } from "../remote/mongoose/model/category.model";
export class CategoryDataSource implements CategoryRepository{
    async create(data: Category): Promise<Category> {
        try {
            const category = await categoryModel.create(data);
            return CategoryMapper.toDomain(category);
        } catch (error) {
            console.error("Error creating category:", error);
            throw error;
        }
    }
    async get(): Promise<Category[]> {
        try {
            const categories = await categoryModel.find();
            return categories.map(CategoryMapper.toDomain);
        } catch (error) {
            console.error("Error fetching categories:", error);
            throw error;
        }
    }
    async getById(data: string): Promise<Category> {
        try {
            const category = await categoryModel.findById(data);
            if (!category) {
                throw new Error("category not found");
            }
            return CategoryMapper.toDomain(category);
        } catch (error) {
            console.error("Error fetching category by ID:", error);
            throw error;
        }
    }
    async update(data: Category): Promise<Category> {
        try {
            const category=await categoryModel.updateOne({_id:data.id},data)
            return CategoryMapper.toDomain(category);
        } catch (error) {
            console.error("Error updating category:", error);
            throw error;
            
        }
    }
    async delete(id: string): Promise<Boolean> {
        try {
            const category=await categoryModel.findByIdAndDelete(id)
                if (!category) {
                    throw new Error("category não encontrado");
                }
                return true;
        }
                catch (error) {
                console.error("Erro ao apagar category:", error);
                throw error;
            }
    }

}