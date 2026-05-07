import { Member } from "../../../domain/entities/member.entity"
import { MemberRepository } from "../../../domain/repositories/member.repository"
import { MemberCreateDTO } from "../../dtos/memberCreate.dto"
import { MemberMapper } from "../../../shared/mapper/member.mapper"
import { MemberRepositoryImpl } from "../../repo/member.repositoryImpl"
export class CreateMemberUseCase {
    constructor(
        private memberRepository:MemberRepositoryImpl
    ){}

    async execute(data:MemberCreateDTO):Promise<Member>{
        const newMember=MemberMapper.fromDTO(data)
        return await this.memberRepository.create(newMember)
    }
}