import express, { json } from 'express';
import dotenv from 'dotenv/config';
import  Message from './routes/message.js';
import cors from 'cors';
import { PrismaClient } from './generated/prisma/index.js';
import Usuarios from './routes/usuarios.js';


const app = express();
app.use(express.json());

app.use(cors({origin:'http://localhost:5173'}));

// puxa a porta atraves do .env
const port = process.env.PORT;

const prisma = new PrismaClient(); 

app.use('/message', Message);

app.use('/usuarios', Usuarios);

app.listen(port, ()=> {
    console.log('Servidor rodandooooo!')
});
