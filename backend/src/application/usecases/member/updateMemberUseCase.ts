import { Member } from "../../../domain/entities/member.entity";
import { MemberRepositoryImpl } from "../../repo/member.repositoryImpl";

export class UpdateMemberUseCase{
    constructor(public repo:MemberRepositoryImpl){}
    async execute(data:Member):Promise<Member>{
        return await this.repo.update(data)
    }
}