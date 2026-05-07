import Router,{Request,Response} from 'express'
import { MemberRepositoryImpl } from '../../../application/repo/member.repositoryImpl';
import { MemberDataSourceRepository } from '../../data/repo/member.datasource';
import { MemberController } from '../controller/member.controller';
import { upload } from '../../service/uploads';

const memberRouter=Router();
const memberRepository=new MemberRepositoryImpl(new MemberDataSourceRepository())
const memberController =new MemberController (memberRepository)


memberRouter.post(
    "/new",
   
    (req, res) => {
      memberController.create(req,res)
    }
  );

memberRouter.get('/all',(req,res)=>{
    memberController.get(req,res)
})

memberRouter.get('/:id',(req,res)=>{
    memberController.getById(req,res)
})

memberRouter.put("/",(req,res)=>{
    memberController.update(req,res)
})

memberRouter.delete("/:id",(req,res)=>{
    memberController.delete(req,res)
})


export default memberRouter;
