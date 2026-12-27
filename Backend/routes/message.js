import express from 'express';

const app = express();
const route = express.Router();

route.get('/', (req, res)=> {
    try {
        res.json({message:'Olá aqui é o Backend!'});
        
    } catch (error) {
        console.log('Error ao enviar mensagem!');
        res.json({message:'Error no servidor...'});
    };
});

export default route;