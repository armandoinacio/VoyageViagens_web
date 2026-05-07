import { Package } from "../../domain/entities/package.entity";
import { PackageRepository } from "../../domain/repositories/packageRepository";
import { PackageDataSource } from "../../infrastructure/data/repo/package.datasource";

export class PackageRepositoryImpl implements PackageRepository{
    constructor(public repo:PackageDataSource){}
    async create(data: Package): Promise<Package> {
        return await this.repo.create(data)
    }
    async get(): Promise<Package[]> {
        return await this.repo.get()
    }
    async getById(data: string): Promise<Package> {
        return await this.repo.getById(data)
    }
    async update(data: Package): Promise<Package> {
       return await this.repo.update(data)
    }
    async delete(id: string): Promise<Boolean> {
        return await this.repo.delete(id)
    }
}