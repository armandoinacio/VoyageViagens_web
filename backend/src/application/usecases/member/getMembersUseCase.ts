import { Member } from "../../../domain/entities/member.entity";
import { MemberRepositoryImpl } from "../../repo/member.repositoryImpl";

export class GetMembersUseCase{
    constructor(public repo:MemberRepositoryImpl){}
    async execute():Promise<Member[]>{
        return await this.repo.get()
    }
}