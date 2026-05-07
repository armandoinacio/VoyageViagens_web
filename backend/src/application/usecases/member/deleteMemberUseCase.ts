import { Member } from "../../../domain/entities/member.entity";
import { MemberRepositoryImpl } from "../../repo/member.repositoryImpl";

export class DeleteMemberUseCase{
    constructor(public repo:MemberRepositoryImpl){}
    async execute(id:string):Promise<Boolean>{
        return await this.repo.delete(id)
    }
}