import {jwtMethods} from "../../utils/security/index.js";

 const authenticate= (req,res,next)=>{

    const reqHeader = req.headers.authorization
    
    if(!reqHeader){
        throw new Error("Token required",{cause:{status:401}})
    }
    const token = reqHeader.split(" ")[1];
    if(!token){
        throw new Error("Invalid Token",{cause:{status:401}})
    }
    const decode = jwtMethods.verifyToken(token);

    req.user = decode;
    next()
}
export default authenticate