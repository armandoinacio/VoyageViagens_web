import Router from 'express'
import { categoryController } from '../controller/category.controller';
import { CategoryDataSource } from '../../data/repo/category.datasource';
import { CategoryRepositoryImpl } from '../../../application/repo/category.repositoryImpl';
const categoryRouter=Router();
const categoryRepository=new CategoryRepositoryImpl(new CategoryDataSource())
const categorycontroller =new categoryController (categoryRepository)


categoryRouter.post("/new",(req,res)=>{
    categorycontroller.create(req,res)
})

categoryRouter.get('/all',(req,res)=>{
    categorycontroller.get(req,res)
})

categoryRouter.get('/:id',(req,res)=>{
    categorycontroller.getById(req,res)
})

categoryRouter.put("/",(req,res)=>{
    categorycontroller.update(req,res)
})

categoryRouter.delete("/:id",(req,res)=>{
    categorycontroller.delete(req,res)
})


export default categoryRouter;
