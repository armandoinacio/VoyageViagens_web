import { Package } from "../../../domain/entities/package.entity";
import { PackageMappper } from "../../../shared/mapper/package.mapper";
import { PackageCreateDto } from "../../dtos/packageCreate.dto";
import { PackageRepositoryImpl } from "../../repo/package.repositoryImpl";
import { UseCase } from "../generic/UseCase";

export class CreatePackageUseCase extends UseCase<PackageRepositoryImpl,PackageCreateDto,Package> {
    async execute(data: PackageCreateDto):Promise<Package> {
       const newPackage=PackageMappper.fromDTO(data);
       return await this.repo.create(newPackage)
    }
}