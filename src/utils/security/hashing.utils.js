import argon2, { argon2id } from 'argon2';

export async function  hashingPass (password){
    return  await argon2.hash(password,{
        type: argon2id,
        parallelism:4,
        timeCost:3,
        memoryCost:64
    })
}

export const verifyPass = async (hashedPass, plaintext) => {
    return await argon2.verify(hashedPass, plaintext)
}