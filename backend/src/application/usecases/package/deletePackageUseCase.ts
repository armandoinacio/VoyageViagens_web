import { PackageRepositoryImpl } from "../../repo/package.repositoryImpl"
export class DeletePackageUseCase{
    constructor(public repo:PackageRepositoryImpl){}
    async execute(id:string):Promise<Boolean>{
        return await this.repo.delete(id)
    }
}