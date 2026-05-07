import { Request, Response } from "express";
import { MemberCreateDTO } from "../../../application/dtos/memberCreate.dto";
import { CreateMemberUseCase } from "../../../application/usecases/member/createMemberUseCase";
import { MemberRepositoryImpl } from "../../../application/repo/member.repositoryImpl";
import { GetMemberByIdUseCase, } from "../../../application/usecases/member/getMemberByIdUseCase";
import { GetMembersUseCase } from "../../../application/usecases/member/getMembersUseCase";
import { DeleteMemberUseCase } from "../../../application/usecases/member/deleteMemberUseCase";
import { UpdateMemberUseCase } from "../../../application/usecases/member/updateMemberUseCase";

export class MemberController{

  constructor(
     public memberRepository:MemberRepositoryImpl
  ){}

  async create(req:Request, res:Response){
    try {
    
        const usecase=new CreateMemberUseCase(this.memberRepository)
        const memberDTO=req.body as MemberCreateDTO;   
        const member=await usecase.execute(memberDTO)
        return res.status(201).json(member);
    } catch (error) {
        return res.status(500).json({ error: "Falhou em criar membro" });
    }
  }

  async get(req:Request,res:Response){
    try {
        const usecase=new GetMembersUseCase(this.memberRepository)
        const members=await usecase.execute();
        return res.status(200).json(members);
    } catch (error) {
        return res.status(500).json({ error: "Falhou em buscar membros" });
    }
  }


  async getById(req:Request,res:Response){
    try {
        const { id } = req.params;

        if (!id || Array.isArray(id)) {
            return res.status(400).json({ message: "ID inválido" });
        }
        const useCase=new GetMemberByIdUseCase(this.memberRepository);
        const member=useCase.execute(id)
        return  res.status(200).json(member);
    } catch (error) {
        return res.status(500).json({ error: "Falhou em buscar membro" });
    }
  }

  async update(req:Request,res:Response){
      try {
        const dto=req.body;
        const usecase=new UpdateMemberUseCase(this.memberRepository)
        const member=usecase.execute(dto)
        if(!member){
            return res.status(301).json({message:"Erro os actualizar o membro"})
        }
        return res.status(200).json({data:member})
      } catch (error) {
        return res.status(500).json({ error: "Falhou ao actualizar o membro" });
      }
  }


  async delete(req:Request,res:Response){
    try {
        const { id } = req.params;

        if (!id || Array.isArray(id)) {
            return res.status(400).json({ message: "ID inválido" });
        }
        const useCase=new DeleteMemberUseCase(this.memberRepository);
        const member=useCase.execute(id)
        return  res.status(201).json(member);
    } catch (error) {
        return res.status(500).json({ error: "Falhou ao apagar o membro" });
    }
}

}