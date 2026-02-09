import { NextFunction, Request, Response } from "express";
import jwt, { JwtPayload } from "jsonwebtoken";
const JWT_SECRET = process.env.JWT_SECRET || "";

declare global {
  namespace Express {
    interface Request {
      userId?: string;
    }
  }
}

export function authMiddleware(
  req: Request,
  res: Response,
  next: NextFunction,
) {
  const authHeader = req.headers.authorization;

  if (!authHeader) {
    return res.status(403).json({ message: "Unauthorized user" });
  }

  const token = authHeader.split(" ")[1];
  if (!token) {
    return res.status(403).json({ message: "unauthorized user" });
  }
  const decoded = jwt.verify(token, JWT_SECRET);
  if (decoded) {
    req.userId = (decoded as JwtPayload).userId;
    next();
  }else{
    return res.status(403).json({message:"unauthorized"});
  }
}
