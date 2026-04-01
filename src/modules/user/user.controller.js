import { Router } from "express";

const userRouter = Router();

import * as userService from './user.service.js'

import {authenticate} from '../../middlewares/index.js'

userRouter.post('/signup',async(req,res,next)=>{
    console.log(req.body)
    const result = await userService.signUp(req.body);
    return res.status(201).json({message : "User Created Successfully",result})
});

userRouter.post('/login',async(req,res,next)=>{
    const result = await userService.login(req.body);
    return res.status(200).json({message : "User Login Successfully",token:result.token})
});

userRouter.patch('/update',authenticate,async(req,res,next)=>{
    const usrId = req.user.id
    const result = await userService.updateUserInfo(usrId,req.body);
    return res.status(201).json({message : "Successfully",result})
});

userRouter.delete('/delete',authenticate,async(req,res,next)=>{
    const usrId = req.user.id
    const result = await userService.deleteAccount(usrId);
    return res.status(200).json({message : " Delete User Successfully",result})
});

userRouter.get('/info',authenticate,async(req,res,next)=>{
    const usrId = req.user.id
    const result = await userService.getUserInfo(usrId);
    return res.status(200).json({message : "Success",result})
});

userRouter.post('/manyUsers',async(req,res,next)=>{
    const result = await userService.manyUsers(req.body);
    return res.status(200).json({message : "Success",result})
});

export default userRouter;