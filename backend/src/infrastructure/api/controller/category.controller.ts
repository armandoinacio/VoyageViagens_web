import { Request, Response } from "express";
import { CreateCategoryUseCase } from "../../../application/usecases/category/createCategoryUseCase";
import { CategoryRepositoryImpl } from "../../../application/repo/category.repositoryImpl";
import { CategoryCreateDTO } from "../../../application/dtos/categoryCreate.dto";
import { GetCategoriesUseCase } from "../../../application/usecases/category/getCategoriesUseCase";
import { GetCategoryByIdUseCase } from "../../../application/usecases/category/getCategoryByIdUseCase";
import { UpdateCategoryUseCase } from "../../../application/usecases/category/updateCategoryUseCase";
import { DeleteCategoryUseCase } from "../../../application/usecases/category/deleteCategoryUseCase";

export class categoryController{

  constructor(
     public repo:CategoryRepositoryImpl
  ){}

  async create(req:Request, res:Response){
    try {
        const usecase=new CreateCategoryUseCase(this.repo)
        const categoryDTO=req.body as CategoryCreateDTO;
        const category=await usecase.execute(categoryDTO)
        return res.status(201).json(category);
    } catch (error) {
        return res.status(500).json({ error: "Falhou ao criar categora" });
    }
  }

  async get(req:Request,res:Response){
    try {
        const usecase=new GetCategoriesUseCase(this.repo)
        const categories=await usecase.execute();
        return res.status(201).json(categories);
    } catch (error) {
        return res.status(500).json({ error: "Falhou ao buscar categorias" });
    }
  }


  async getById(req:Request,res:Response){
    try {
        const { id } = req.params;

        if (!id || Array.isArray(id)) {
            return res.status(400).json({ message: "ID inválido" });
        }
        const useCase=new GetCategoryByIdUseCase(this.repo);
        const category=useCase.execute(id)
        return  res.status(201).json(category);
    } catch (error) {
        return res.status(500).json({ error: "Falhou em buscar categoria" });
    }
  }


  async update(req:Request,res:Response){
      try {
        const dto=req.body;
        const usecase=new UpdateCategoryUseCase(this.repo)
        const category=usecase.execute(dto)
        if(!category){
            return res.status(301).json({message:"Erro os actualizar o categoria"})
        }
        return res.status(200).json({data:category})
      } catch (error) {
        return res.status(500).json({ error: "Falhou ao actualizar o categoria" });
      }
  }


  async delete(req:Request,res:Response){
    try {
        const { id } = req.params;

        if (!id || Array.isArray(id)) {
            return res.status(400).json({ message: "ID inválido" });
        }
        const useCase=new DeleteCategoryUseCase(this.repo);
        const category=useCase.execute(id)
        return  res.status(201).json(category);
    } catch (error) {
        return res.status(500).json({ error: "Falhou ao apagar o categoria" });
    }
}

}