import dotenv from 'dotenv';

dotenv.config({path :`.${process.env.NODE_ENV}.env`});
export const appConfig = {
    port : process.env.PORT ?? 3000,
  
    env : process.env.NODE_ENV ?? "env",
}
 export const dbConfig = {
    MONGO_URI : process.env.MONGO_URI 

}

export const token ={
    TOKEN_KEY :process.env.SECRET_TOKEN
}
export const encryption = {
    ENC_KEY: process.env.ENC_KEY,
    IV_LENGTH : process.env.KEY_IV
}
