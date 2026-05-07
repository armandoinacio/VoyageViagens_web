import { AuthDTO } from "../../application/dtos/auth.dto";

export const AuthDtoImpl=(body:any):AuthDTO=>{
    return {phone:body.phone,
     password:body.password}
}