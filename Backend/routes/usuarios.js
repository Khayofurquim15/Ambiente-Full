import express from 'express';
import { PrismaClient } from '../generated/prisma/index.js';
import bcrypt from 'bcryptjs';

const app = express();
const route = express.Router();

const prisma = new PrismaClient();

route.post('/cadastrar', async (req, res)=> {
    try {
        const {name, email, password} = req.body;

        const findUser = await prisma.user.findUnique({
            where:{email: email},
        });

        if(findUser){
            throw new Error('Usuario já cadastrado!');
        }

        const salt = await bcrypt.genSalt(10);
        const hashPassword = await bcrypt.hash(password, salt);
        
        const user = await prisma.user.create({
            data: {
                name,
                email,
                password: hashPassword,
            },
        });
        
        res.status(201).json({message:'Usuario cadastrado com sucesso!'});
    
    } catch (error) {
        console.log(error);
        return res.status(400).json({
            message: error.message
        });
    }
});


export default route;