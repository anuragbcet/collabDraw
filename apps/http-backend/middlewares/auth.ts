import { NextFunction, Request, Response } from "express";
import jwt from 'jsonwebtoken'
const JWT_SECRET = process.env.JWT_SECRET || "";

export function authMiddleware(req:Request,res:Response,next:NextFunction){
    const token = req.headers["authorization"];
    if(!token){
        return res.status(403).json({message:"unauthorized user"});
    }
    const decoded = jwt.verify(token,JWT_SECRET)
    //@ts-ignore
    req.userId = decoded.userId
    next()
}