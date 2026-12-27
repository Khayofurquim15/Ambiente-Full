import express, { json } from 'express';
import dotenv from 'dotenv/config';
import  Message from './routes/message.js';
import cors from 'cors';

const app = express();
app.use(express.json());
app.use(cors({origin:'http://localhost:5173'}));

const port = process.env.PORT;

app.use('/message', Message);

app.listen(port, ()=> {
    console.log('Servidor rodandooooo!')
});
