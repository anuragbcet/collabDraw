import prisma from "@repo/db/client";
import { Router } from "express";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { authMiddleware } from "../middlewares/auth.js";

const JWT_SECRET = process.env.JWT_SECRET || "";
const userRouter: Router = Router();

userRouter.post("/signup", async (req, res) => {
  const { email, password, name } = req.body;
  if(!email || !password || !name){
    return res.status(403).json({message:"Enter valid inputs"});
  }
  try {
    const existingUser = await prisma.user.findFirst({
      where: {
        email: email,
      },
    });
    if (existingUser) {
      return res
        .status(403)
        .json({ message: "User with this email already exists" });
    }
    const hashedPassword = await bcrypt.hash(password, 10);

    const newUser = await prisma.user.create({
      data: {
        email: email,
        name: name,
        password: hashedPassword,
      },
    });
    return res.status(201).json({ newUser });
  } catch (error) {
    return res.status(403).json({
        status:"failed",
        message:"Problem occured during signup"
    })
  }
});

userRouter.post("/signin", async (req, res) => {
  const { email, password } = req.body;
  if(!email || !password){
    return res.status(403).json({message:"Enter valid inputs"});
  }
  try {
    const user = await prisma.user.findFirst({where :{email:email}});
    if(!user){
        return res.status(403).json({message:"User not found"});
    }
    const isMatch = await bcrypt.compare(password,user.password);
    if(!isMatch){
        return res.status(403).json({message:"Invalid username or password"});
    }
    const token = await jwt.sign({userId:user.id},JWT_SECRET);
    return res.status(201).json({
      token:token
    })
    
  } catch (error) {
    return res.status(403).json({message:"Invalid username or password"});
  }
});

userRouter.post("/room", authMiddleware, async (req, res) => {
  const userId = req.userId;
  const slug = req.body?.slug;
  if(!userId || !slug){
    return res.status(403).json({message:"Enter valid inputs"});
  }
  try {
    const newRoom = await prisma.room.create({
      data:{
        adminId:userId,
        slug:slug
      }
    })
    return res.status(201).json({ 
      status:"success",
      roomId:newRoom.id
    });
  } catch (error) {
    return res.status(411).json({
      status:"failed",
      message:"room already exists with this name"
    })
  }
});

userRouter.get('/chats/:roomId',async (req,res)=>{
  const roomId = Number(req.params.roomId);
  const messages = await prisma.chat.findMany({
    where:{
      roomId:roomId
    },
    orderBy:{
      id:'desc'
    },
    take:50
  });
  res.json({messages});
})

userRouter.get('/room/:slug',async (req,res)=>{
  const slug = req.params.slug;
  const room = await prisma.room.findFirst({
    where:{
      slug
    },
  });
  res.json({room});
})

export default userRouter;
