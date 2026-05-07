import { Package } from "../../../domain/entities/package.entity";
import { PackageRepositoryImpl } from "../../repo/package.repositoryImpl";

export class GetPackagesUseCase{
    constructor(public repo:PackageRepositoryImpl){}
    async execute():Promise<Package[]>{
        return await this.repo.get()
    }
}