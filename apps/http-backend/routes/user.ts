import prisma from "@repo/db/client";
import  {Router}   from "express";
import jwt from 'jsonwebtoken'
import { authMiddleware } from "../middlewares/auth.js";

const JWT_SECRET = process.env.JWT_SECRET || "";
const userRouter:Router = Router()

userRouter.post('/signup',async (req,res)=>{
    const{email,password}= req.body;
    console.log(email);
    console.log(password);
    const newUser = await prisma.user.create({
        data:{
            email:email,
            password:password
        }
    })
    return res.status(201).json({message:"signup route"})
});

userRouter.post('/signin',(req,res)=>{
    const {email,password} =req.body;
    const userId=1;
    const token = jwt.sign({userId},JWT_SECRET)
    return res.status(201).json({token:token});
});

userRouter.post('/create-room',authMiddleware,(req,res)=>{
    const userId =req.userId;
    console.log(userId);
    return res.status(201).json({message:"room created"});
})

export default userRouter;