import { Package } from "../../../domain/entities/package.entity"
import { PackageRepositoryImpl } from "../../repo/package.repositoryImpl"
export class GetPackageByIdUseCase{
    constructor(public repo:PackageRepositoryImpl){}
    async execute(id:string):Promise<Package>{
        return await this.repo.getById(id)
    }
}