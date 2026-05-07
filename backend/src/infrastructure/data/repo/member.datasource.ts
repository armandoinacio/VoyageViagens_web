import { Member } from "../../../domain/entities/member.entity";
import { MemberRepository } from "../../../domain/repositories/member.repository";
import { MemberMapper } from "../../../shared/mapper/member.mapper";
import { MemberModel } from "../remote/mongoose/model/member.model";
export class MemberDataSourceRepository implements MemberRepository{
    async create(data: Member): Promise<Member> {
        try {
            const member = await MemberModel.create(data);
            return MemberMapper.toDomain(member);
        } catch (error) {
            console.error("Error creating member:", error);
            throw error;
        }
    }
    async get(): Promise<Member[]> {
        try {
            const members = await MemberModel.find();
            return members.map(MemberMapper.toDomain);
        } catch (error) {
            console.error("Error fetching members:", error);
            throw error;
        }
    }
    async getById(data: string): Promise<Member> {
        try {
            const member = await MemberModel.findById(data);
            if (!member) {
                throw new Error("Member not found");
            }
            return MemberMapper.toDomain(member);
        } catch (error) {
            console.error("Error fetching member by ID:", error);
            throw error;
        }
    }
    async update(data: Member): Promise<Member> {
        try {
            const member=await MemberModel.updateOne({_id:data.id},data)
            return MemberMapper.toDomain(member);
        } catch (error) {
            console.error("Error updating member:", error);
            throw error;
            
        }
    }
    async delete(id: string):Promise<Boolean> {
        try {
            const member=await MemberModel.findByIdAndDelete(id)
                if (!member) {
                    throw new Error("Membro não encontrado");
                }
                return true;
        }
                catch (error) {
                console.error("Erro ao apagar membro:", error);
                throw error;
            }
    
    
    }

}