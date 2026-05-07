import { Package } from "../../../domain/entities/package.entity";
import { PackageRepositoryImpl } from "../../repo/package.repositoryImpl";

export class UpdatePackageUseCase{
    constructor(public repo:PackageRepositoryImpl){}
    async execute(data:Package):Promise<Package>{
        return await this.repo.update(data)
    }
}