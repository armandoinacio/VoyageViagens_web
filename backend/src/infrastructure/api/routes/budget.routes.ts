import Router from 'express'
import { BudgetController } from '../controller/budget.controller';
import { BudgetDataSource } from '../../data/repo/budget.datasource';
import { BudgetRepositoryImpl } from '../../../application/repo/budget.repositoryImpl';
const budgetRouter=Router();
const categoryRepository=new BudgetRepositoryImpl(new BudgetDataSource())
const budgetController =new BudgetController (categoryRepository)


budgetRouter.post("/new",(req,res)=>{
    budgetController.create(req,res)
})

budgetRouter.get('/all',(req,res)=>{
    budgetController.get(req,res)
})

budgetRouter.get('/:id',(req,res)=>{
    budgetController.getById(req,res)
})

budgetRouter.put("/",(req,res)=>{
    budgetController.update(req,res)
})

/*budgetRouter.delete("/:id",(req,res)=>{
    budgetController.delete(req,res)
})*/


export default budgetRouter;
