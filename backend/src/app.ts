import express from "express";
import cors from "cors";
import memberRouter from "./infrastructure/api/routes/member.routes";
import categoryRouter from "./infrastructure/api/routes/category.routes";
import packageRouter from "./infrastructure/api/routes/packge.routes";
import { connectDB } from "./shared/utils/config";
import budgetRouter from "./infrastructure/api/routes/budget.routes";

 export const  app = express();

 app.use(express.json());
 app.use(express.urlencoded({ extended: true }));
app.use(cors({
    origin: '*', // Apenas para teste
    methods: ['GET', 'POST', 'PUT', 'DELETE']
  }));
  connectDB();
  app.use("/uploads", express.static("uploads"));
  app.use("/api/v1/member", memberRouter);
  app.use("/api/v1/category", categoryRouter);
  app.use("/api/v1/package", packageRouter);
  app.use("/api/v1/budget", budgetRouter);
  
 
  


