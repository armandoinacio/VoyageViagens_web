import { Package } from "../../../domain/entities/package.entity";
import { PackageRepository } from "../../../domain/repositories/packageRepository";
import { PackageMappper } from "../../../shared/mapper/package.mapper";
import { PackageModel } from "../remote/mongoose/model/package.model";
export class PackageDataSource implements PackageRepository{
    async create(data: Package): Promise<Package> {
        try {     
          const result = await PackageModel.create(data);      
          return PackageMappper.toDomain(result);
        } catch (error) {
          console.error("Erro ao criar pacote:", error);
          throw error;
        }
      }
    async get(): Promise<Package[]> {
        try {
            const packages = await PackageModel.find();
            return packages.map(PackageMappper.toDomain);
        } catch (error) {
            console.error("Erro ao buscar pacotes:", error);
            throw error;
        }
    }
    async getById(data: string): Promise<Package> {
        try {
            const result=await PackageModel.findOne({_id:data})
            return PackageMappper.toDomain(result);
        } catch (error) {
            console.error("Erro ao buscar pacote:", error);
            throw error;
        }
    }
    async update(data: Package): Promise<Package> {
        try {
            const result=await PackageModel.findByIdAndUpdate(data.id,data,{new:true})
            return PackageMappper.toDomain(result)
        } catch (error) {
            console.error("Erro ao actualizar pacote:", error);
            throw error;
        }
    }
    async delete(id: string): Promise<Boolean> {
        try {
            const result=await PackageModel.findByIdAndDelete(id)
                if (!result) {
                    throw new Error("Pacote não encontrado");
                }
                return true;
        }
                catch (error) {
                console.error("Erro ao apagar pacote:", error);
                throw error;
            }
    }

}