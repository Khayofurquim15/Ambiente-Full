import express from 'express';
import { PrismaClient } from '../generated/prisma/index.js';

const app = express();
const route = express.Router();

const prisma = new PrismaClient();

route.post('/cadastrar', async (req, res)=> {
    try {
        const {name, email, password} = req.body;
        
        const user = await prisma.user.create({
            data: {
                name,
                email,
                password,
            },
        });
        
        res.status(201).json({message:'Usuario cadastrado com sucesso!'});
    } catch (error) {
        console.log(error);
        res.status(501).json({message:'Erro ao cadastrar usuario...'});
    }
});


export default route;