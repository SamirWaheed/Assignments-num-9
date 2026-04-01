import crypto from 'node:crypto';
import { encryption } from '../../config/env.config.js';

let key = encryption.ENC_KEY;

key = Buffer.from(key,'hex');

export const encrypt = (plainText)=>{
   const  ivLength = crypto.randomBytes(Number(encryption.IV_LENGTH))

    const cipher = crypto.createCipheriv("aes-256-cbc",key,ivLength);
    let encrypted = cipher.update(plainText,'utf-8','hex')
    encrypted += cipher.final('hex')
    
    return `${ivLength.toString('hex')}:${encrypted.toString('hex')}`
}

export const decrypt = (text)=>{

    const {ivBuffer,encryptedText} = text.split(":");
    const iv = Buffer.from(ivBuffer,'hex');
    const decipher = crypto.createDecipheriv("aes-256-cbc",key,iv);
    
    let decrypted = decipher.update(encryptedText,"hex",'utf-8');
    decrypted += decipher.final('utf-8')
    return decrypted
}