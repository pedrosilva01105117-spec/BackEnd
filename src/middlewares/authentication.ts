import { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken"; 
import { Funcionarios } from "../../generated/prisma/client";


export function authentication(
    request: Request,
     response: Response,
     next: NextFunction
    ) {
    try{                                        // @ts-ignore
        const authHender = request.headers.authorization; 

    if (!authHender) {
        return response.status(401).json("Não autenticado")
    }

  const token = authHender.split(" ")[1];

  const decoded = jwt.verify(token, process.env.JWT_SECRET!)

  if (!request.body){
    request.body = {};
  }
  request.body.user = decoded as Funcionarios

  next();
} catch (e) {
    console.error(e)
    return response.status(401).json("Não autenticado")
}
}