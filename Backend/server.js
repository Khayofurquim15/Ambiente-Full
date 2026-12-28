import express, { json } from 'express';
import dotenv from 'dotenv/config';
import  Message from './routes/message.js';
import cors from 'cors';
import { PrismaClient } from './generated/prisma';


const app = express();
app.use(express.json());

app.use(cors({origin:'http://localhost:5173'}));

// puxa a porta atraves do .env
const port = process.env.PORT;

const prisma = new PrismaClient(); 
module.exports = prisma; // assim todas as rotas podem usar prisma

app.use('/message', Message);

app.listen(port, ()=> {
    console.log('Servidor rodandooooo!')
});
