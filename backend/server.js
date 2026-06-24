import express from "express";
import cors from "cors";
import { connectDb } from "./config/db.js";
import foodRouter from "./routes/foodRoute.js";
import userRouter from "./routes/userRoute.js";
import 'dotenv/config'
import cartRouter from "./routes/cartRoute.js";
import orderRouter from "./routes/orderRoute.js";

//app config
const app=express();
const port=4000;

//midlleware
app.use(express.json());
app.use(cors());

//db connection
connectDb();

//api endpoint
app.use("/api/food",foodRouter);
app.use("/images",express.static("uploads"));
app.use("/api/user",userRouter);
app.use("/api/cart",cartRouter)
app.use("/api/order",orderRouter);

app.get("/",(req,res)=>{
    res.send("API WORKING");
})
app.listen(port,()=>{
    console.log(`Server started on https://localhost:${port}`);    
})
//mongodb+srv://GreatStack:202001@cluster0.6x9zjmm.mongodb.net/?appName=Cluster0
