import { Member } from "../../../domain/entities/member.entity";
import { MemberRepositoryImpl } from "../../repo/member.repositoryImpl";

export class GetMemberByIdUseCase{
    constructor(public repo:MemberRepositoryImpl){}
    async execute(id:string):Promise<Member>{
        return await this.repo.getById(id)
    }
}