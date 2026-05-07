import { AuthDTO } from "../../application/dtos/auth.dto";

export interface AuthRepository{
   login(data:AuthDTO):Promise<any>
   logout(userId:string):Promise<string> 
 
}