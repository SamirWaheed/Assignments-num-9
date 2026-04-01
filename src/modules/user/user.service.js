/* 
    -read data
    - check isUser exist
    -handel error 
    -create new doc with new user
*/

import {
    User
} from "../../database/models/index.js";

import { encryptMethods,hashMethods,jwtMethods} from "../../utils/security/index.js";

export async function signUp(body) {

    const {
        firstName,
        midName,
        lastName,
        userEmail,
        userPassword,
        userPhone,
        userAge
    } = body;
    
    const isExist = await User.findOne({
        email: userEmail
    }).select("email");

    if (isExist) {
        throw new Error("email already exist before", {
            cause: {
                status: 409
            }
        })
    }
    const user = {
         firstName,
        midName,
        lastName,
        email: userEmail,
        password: await hashMethods.hashingPass(userPassword),
        age: userAge
    }

    if(userPhone){
        user.phone = encryptMethods.encrypt(userPhone)
    }
    console.log(user.phone)
    const newUser = await User.create(user);
    return newUser
}    

   


export async function login(body) {
    const {
        userEmail,
        userPassword
    } = body;

    const user = await User.findOne({
        email: userEmail
    }).select("email password");

    if (!user) {
        throw new Error("email not exist", {
            cause: {
                status: 404
            }
        });
    }

   const verify = await hashMethods.verifyPass(user.password,userPassword)


      if (!verify){
        throw new Error("Invalid Password",{cause:{status:409}})
      }

    const payload = {id:user._id};
    const token =jwtMethods.createToken(payload);

    

    return {
       user,token
    }
}

export async function updateUserInfo(_id,body) {
    console.log(body)
    const {
        firstName,
        midName,
        lastName,
        userEmail,

        userPhone,
        userAge
    } = body;

    if (userEmail) {
        const isExist = await User.findOne({
            email: userEmail
        });
        if (isExist) {
            throw new Error(
                 "Email already Exist ",{ cause: {
                    status: 409
                }}
               
            )
        }

    }

    const result = await User.findByIdAndUpdate(_id, {
        firstName,
        midName,
        lastName,
        email:userEmail,
    
        phone:encryptMethods.encrypt(userPhone),
        age:userAge
    },{
        runValidators:true, new: true
    })
    if(!result){
        throw new Error ("Can not find user",{cause:{status:404}})
    }
    return result

};

export async function deleteAccount (_id){

    const isExist = await User.findOneAndDelete(_id)
    if(!isExist){
        throw new Error ("Can not find user",{cause:{status:404}})
    }
    
   return isExist

}
export async function getUserInfo (_id){

    const findUser = await User.findById(_id)
    if(!findUser){
        throw new Error ("Can not find user",{cause:{status:404}})
    }
    if(findUser.phone){
        findUser.phone = encryptMethods.decrypt(findUser.phone)
    }
   return findUser

}

export async function manyUsers(body){

    const users = body.map(user=>({
        firstName : user.firstName,
        midName : user.midName,
        lastName : user.lastName,
        email : user.userEmail,
        password : user.userPassword,
        phone : user.userPhone,
        age : user.userAge
    }));

    const newUser = await User.insertMany(users);
    return newUser
}