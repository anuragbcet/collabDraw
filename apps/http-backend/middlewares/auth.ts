import { NextFunction, Request, Response } from "express";
import jwt, { JwtPayload } from 'jsonwebtoken'
const JWT_SECRET = process.env.JWT_SECRET || "";

declare global {
  namespace Express {
    interface Request {
      userId?: string;
    }
  }
}

export function authMiddleware(req:Request,res:Response,next:NextFunction){
    const token = req.headers["authorization"];
    if(!token){
        return res.status(403).json({message:"unauthorized user"});
    }
    const decoded = jwt.verify(token,JWT_SECRET)
    req.userId = (decoded as JwtPayload).userId ;
    next()
}