import { Request,Response } from "express";
import { BudgetRepositoryImpl } from "../../../application/repo/budget.repositoryImpl";
import { CreateBudgetUseCase } from "../../../application/usecases/budget/createBudget.usecase";
import { BudgetCreateDTO } from "../../../application/dtos/budgetCreate.dto";
import { GetBudgetUseCase } from "../../../application/usecases/budget/getBudget.usecase";
import { EmailService } from "../../service/email";
export class BudgetController{
    constructor(public repo:BudgetRepositoryImpl){}

    async create(req:Request,res:any){
        const emailService = new EmailService();
       try {
        const data = req.body as BudgetCreateDTO;
        const usecase= new CreateBudgetUseCase(this.repo);
        const result = await usecase.execute(data);
        await emailService.sendEmail(
            data.email,
            "Orçamento de Viagem Criado com Sucesso",
            `
            <div style="font-family: Arial, sans-serif; background:#f5f7fa; padding:20px;">
              <div style="max-width:600px; margin:0 auto; background:#ffffff; border-radius:10px; overflow:hidden; box-shadow:0 4px 10px rgba(0,0,0,0.1);">
          
                <!-- HEADER -->
                <div style="background:#0a2540; padding:20px; text-align:center;">
                  <img src="https://SEU-LOGO-AQUI.png" alt="Logo" style="height:50px;" />
                </div>
          
                <!-- BODY -->
                <div style="padding:30px;">
                  <h2 style="color:#0a2540;">Olá, ${data.name}</h2>
          
                  <p style="color:#333; line-height:1.6;">
                    É com grande satisfação que informamos que o seu orçamento de viagem foi criado com sucesso.
                  </p>
          
                  <div style="background:#f0f4f8; padding:15px; border-radius:8px; margin:20px 0;">
                    <p><strong>📍 Destino:</strong> ${data.destination}</p>
                    <p><strong>📅 Data da viagem:</strong> ${data.travel_date}</p>
                    <p><strong>🕒 Data do pedido:</strong> ${new Date().toLocaleDateString()}</p>
                  </div>
          
                  <p style="color:#333; line-height:1.6;">
                    A nossa equipa está a analisar cuidadosamente os detalhes para lhe oferecer a melhor experiência possível.
                  </p>
          
                  <p style="color:#333; line-height:1.6;">
                    Em breve entraremos em contacto com a proposta completa.
                  </p>
          
                  <p style="margin-top:30px;">
                    Atenciosamente,<br/>
                    <strong>Voyage Viagens</strong>
                  </p>
                </div>
          
                <!-- FOOTER -->
                <div style="background:#0a2540; color:#fff; text-align:center; padding:15px; font-size:12px;">
                  © ${new Date().getFullYear()} Voyage Viagens - Todos os direitos reservados
                </div>
          
              </div>
            </div>
            `
          );

          await emailService.sendEmail(
            "leandrovendedoor@gmail.com",
            "📥 Nova Reserva Recebida",
            `
            <div style="font-family: Arial, sans-serif; background:#f4f6f8; padding:20px;">
              <div style="max-width:600px; margin:auto; background:#ffffff; border-radius:10px; overflow:hidden; box-shadow:0 4px 10px rgba(0,0,0,0.08);">
          
                <!-- HEADER -->
                <div style="background:#0a2540; color:#fff; padding:20px; text-align:center;">
                  <h2 style="margin:0;">Nova Reserva</h2>
                </div>
          
                <!-- BODY -->
                <div style="padding:25px;">
                  <p style="font-size:16px; color:#333;">
                    Uma nova solicitação de orçamento foi registrada na plataforma.
                  </p>
          
                  <div style="background:#f1f5f9; padding:15px; border-radius:8px; margin-top:20px;">
                    <p><strong>👤 Cliente:</strong> ${data.name}</p>
                    <p><strong>📞 Telefone:</strong> ${data.phone}</p>
                    <p><strong>📧 Email:</strong> ${data.email}</p>
                    <p><strong>📍 Destino:</strong> ${data.destination}</p>
                    <p><strong>📅 Data da viagem:</strong> ${data.travel_date}</p>
                    <p><strong>🕒 Data do pedido:</strong> ${new Date().toLocaleString()}</p>
                  </div>
          
                  <p style="margin-top:20px; color:#333;">
                    Recomenda-se entrar em contacto com o cliente o mais breve possível para dar continuidade ao atendimento.
                  </p>
          
                </div>
          
                <!-- FOOTER -->
                <div style="background:#0a2540; color:#fff; text-align:center; padding:12px; font-size:12px;">
                  Site de Reservas
                </div>
          
              </div>
            </div>
            `
          );


        return res.status(201).json(result);
       } catch (error) {

        console.error(error,"Erro ao Criar Orcamento");
        
       }
      
    }

    async get(req:Request,res:Response){
         try {
          const usecase= new GetBudgetUseCase(this.repo);
          const result = await usecase.execute();
          return res.status(200).json(result);
         } catch (error) {
    
          console.error(error,"Erro ao Obter Orcamento");
          
         }
    }

    async getById(req:Request,res:Response){
            try {
            const id = req.params.id;
            const usecase= new GetBudgetUseCase(this.repo);
            const result = await usecase.execute();
            return res.status(200).json(result);
            } catch (error) {
        
            console.error(error,"Erro ao Obter Orcamento por ID");
            
            }
    }
    async update(req:Request,res:Response){
        try {
            const data = req.body ;
            const usecase= new CreateBudgetUseCase(this.repo);
            const result = await usecase.execute(data);
            return res.status(200).json(result);
        } catch (error) {
            
        }
    }

   /* async delete(req:Request,res:Response){
        try {
            const id = req.params.id;
            if(!id || Array.isArray(id) ) return res.status(400).json({message:"id é obrigatório"});
            const usecase= new dele(this.repo);
            const result = await usecase.execute(id);
            return res.status(200).json(result);
        } catch (error) {
            
        }
    }*/
}