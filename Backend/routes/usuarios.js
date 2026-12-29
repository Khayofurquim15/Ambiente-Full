import express from 'express';
import { PrismaClient } from '../generated/prisma/index.js';
import bcrypt from 'bcryptjs';
import dotenv from 'dotenv';
import jwt from 'jsonwebtoken';

const app = express();
const route = express.Router();

const JWT_SECRET = process.env.JWT_SECRET;

// faz a conecção do banco atraves do prisma
const prisma = new PrismaClient();

route.post('/cadastrar', async (req, res)=> {
    try {
        const {name, email, password} = req.body;

        // procura o usuarios pelo email
        const findUser = await prisma.user.findUnique({
            where:{email: email},
        });

        if(findUser){ // verifica se ele ja existe no banco
            throw new Error('E-mail já cadastrado! Entre em sua conta.');
        }

        // gera a "força" da criptografia
        const salt = await bcrypt.genSalt(10);
        // faz o hash na senha
        const hashPassword = await bcrypt.hash(password, salt);
        
        // manda as info pro prisma e ele cria pro banco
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

route.post('/login', async (req, res)=> {
    try {
        const {email, password} = req.body;

        // procura o usuario pelo email
        const user = await prisma.user.findUnique({
            where:{email: email},
        });

        if(!user){// verifica se existe no banco de dados
            throw new Error('Usuario não existe! Crie uma conta.');
        }
        
        // compara as senhas
        const checkPassword = await bcrypt.compare(password, user.password);

        if(!checkPassword){ // verifica se esta correto
            throw new Error('Senha incorreta! Tente novamente.');
        }

        res.status(200).json({message:'Correto! Login feito.'});
        
    } catch (error) {
        console.log(error);
        return res.status(401).json({
            message: error.message
        });
    }
});


export default route;