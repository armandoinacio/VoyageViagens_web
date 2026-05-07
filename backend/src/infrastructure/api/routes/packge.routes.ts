import Router from 'express'
const packageRouter=Router();
import { PackageDataSource } from '../../data/repo/package.datasource';
import { PackageController } from '../controller/package.controller';
import { PackageRepositoryImpl } from '../../../application/repo/package.repositoryImpl';
const packageRepository=new PackageRepositoryImpl(new PackageDataSource())
const packageController =new PackageController (packageRepository)


packageRouter.post("/new",(req,res)=>{
    packageController.create(req,res)
})

packageRouter.get('/all',(req,res)=>{
    packageController.get(req,res)
})

packageRouter.get('/:id',(req,res)=>{
    packageController.getById(req,res)
})

packageRouter.put("/",(req,res)=>{
    packageController.update(req,res)
})

packageRouter.delete("/:id",(req,res)=>{
    packageController.delete(req,res)
})


export default packageRouter;
