import jwt from 'jsonwebtoken'
import { token } from '../../config/env.config.js'
const key = token.TOKEN_KEY;

export const createToken = (payload)=>{

    return jwt.sign(payload,key,{
        expiresIn:`${1}hour`
    })
}

export const verifyToken = (token)=>{
    return jwt.verify(token,key,{})
}