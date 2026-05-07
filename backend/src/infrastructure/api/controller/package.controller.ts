import { PackageCreateDto } from "../../../application/dtos/packageCreate.dto";
import { PackageRepositoryImpl } from "../../../application/repo/package.repositoryImpl";
import { CreatePackageUseCase } from "../../../application/usecases/package/createPackageUseCase";
import { Request,Response } from "express";
import { GetPackagesUseCase } from "../../../application/usecases/package/getPackagesUseCase";
import { GetPackageByIdUseCase } from "../../../application/usecases/package/getPackageByIdUseCase";
import { UpdatePackageUseCase } from "../../../application/usecases/package/updatePackageUseCase";
import { DeletePackageUseCase } from "../../../application/usecases/package/deletePackageUseCase";
export class PackageController{

  constructor(
     public repo:PackageRepositoryImpl
  ){}

  async create(req:Request, res:Response){
    try {
        const usecase=new CreatePackageUseCase(this.repo)
        const packageDTO=req.body as PackageCreateDto;
        const result=await usecase.execute(packageDTO)
        return res.status(201).json(result);
    } catch (error) {
        return res.status(500).json({ error: "Falhou em criar pacote" });
    }
  }

  async get(req:Request,res:Response){
    try {
        const usecase=new GetPackagesUseCase(this.repo)
        const packages=await usecase.execute();
        return res.status(200).json(packages);
    } catch (error) {
        return res.status(500).json({ error: "Falhou em buscar pacotes" });
    }
  }


  async getById(req:Request,res:Response){
    try {
        const { id } = req.params;
         console.log("ID recebido:", id); // Log para verificar o valor de id
        if (!id || Array.isArray(id)) {
            return res.status(400).json({ message: "ID inválido" });
        }
        const useCase=new GetPackageByIdUseCase(this.repo);
        const result=await useCase.execute(id)
        console.log(result)
        return  res.status(200).json(result);
    } catch (error) {
        return res.status(500).json({ error: "Falhou em buscar pacote" });
    }
  }


  async update(req:Request,res:Response){
      try {
        const dto=req.body;
        const usecase=new UpdatePackageUseCase(this.repo)
        const result=await usecase.execute(dto)
        if(!result){
            return res.status(301).json({message:"Erro os actualizar o pacote"})
        }
        return res.status(200).json({data:result})
      } catch (error) {
        return res.status(500).json({ error: "Falhou ao actualizar o pacote" });
      }
  }


  async delete(req:Request,res:Response){
    try {
        const { id } = req.params;

        if (!id || Array.isArray(id)) {
            return res.status(400).json({ message: "ID inválido" });
        }
        const useCase=new DeletePackageUseCase(this.repo);
        const result=await useCase.execute(id)
        return  res.status(201).json(result);
    } catch (error) {
        return res.status(500).json({ error: "Falhou ao apagar o pacote" });
    }
}

}