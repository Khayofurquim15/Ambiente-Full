import express from 'express';
import { PrismaClient } from '../generated/prisma/index.js';
import bcrypt from 'bcryptjs';

const app = express();
const route = express.Router();

const prisma = new PrismaClient();

route.post('/cadastrar', async (req, res)=> {
    try {
        const {name, email, password} = req.body;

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
        res.status(501).json({message:'Erro ao cadastrar usuario...'});
    }
});


export default route;