import { Member } from "../../domain/entities/member.entity";
import { MemberRepository } from "../../domain/repositories/member.repository";
import { MemberDataSourceRepository } from "../../infrastructure/data/repo/member.datasource";

export class MemberRepositoryImpl implements MemberRepository{
    constructor(public repo:MemberDataSourceRepository){}
    async create(data: Member): Promise<Member> {
        return await this.repo.create(data)
    }
    async get(): Promise<Member[]> {
        return await this.repo.get()
    }
    async getById(id: string): Promise<Member> {
        return await this.repo.getById(id)
    }
    async update(data: Member): Promise<Member> {
        return await this.repo.update(data)
    }
    async delete(id: string):Promise<Boolean> {
        return await this.repo.delete(id)
    }

}