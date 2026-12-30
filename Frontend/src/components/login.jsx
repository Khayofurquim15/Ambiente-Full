import React from "react";
import { useState } from "react";

function Login(){

    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    const [status, setStatus] = useState('');

    async function HandleSubmit(evento) {
        evento.preventDefault();
        setStatus('Verificando dados...')

        try {
            const resposta = await fetch('http://localhost:3000/usuarios/login', {

                method:'POST',
                headers:{
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    email: String(email),
                    password: String(password),
                }),
            });

            const data = await resposta.json();
            setStatus(data.message);

            if(!resposta.ok){
                throw new Error(`Erro no login: ${resposta.status} `);
            }

            setEmail('');
            setPassword('');
            
        } catch (error) {
            console.log(error);
        };
    };

    return(
        <form onSubmit={HandleSubmit} >
            <h2>Entre na sua conta.</h2>

            <input
                type="email"
                placeholder="Digite seu email ficticio..."
                required
                id="email"
                onChange={(e)=> setEmail(e.target.value)}
                value={email}
            />

            <input
                type="password"
                placeholder="Digite sua senha..."
                required
                id="password"
                onChange={(e)=> setPassword(e.target.value)}
                value={password}
            />

            <button type="submit" >
                Entrar na conta
            </button>

            <p>{status}</p>
        </form>
    );
};

export default Login;