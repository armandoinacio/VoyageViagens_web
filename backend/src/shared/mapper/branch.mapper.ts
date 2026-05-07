import { BranchCreateDTO } from "../../application/dtos/branchCreate.dto";
import { BranchResponseDTO } from "../../application/dtos/branchResponse.dto";
import { Branch } from "../../domain/entities/branch.entity";

    export class BranchMapper{
        static toDTO(branch:BranchCreateDTO):Branch{
            return new Branch (
                "", 
                branch.store_id,
                branch.name,
                branch.address,
                branch.province_id,
                branch.city_id,
                branch.coordinates,
                branch.hours,
                new Date().toDateString()
                )
        }

        static toDomain(branch:BranchResponseDTO):Branch{
            return new Branch(
                branch.branch_id,
                branch.store_id,
                branch.name,
                branch.address,
                branch.province_id,
                branch.city_id,
                branch.coordinates,
                branch.hours,
                branch.created_at.toString()
            )
        }
    }