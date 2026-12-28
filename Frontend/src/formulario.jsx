import React from "react";
import { useState } from "react";

function Cadastro(){

    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    const [status, setStatus] = useState('');

    async function handleSubmit(evento){
        evento.preventDefault();
        setStatus('Carregando...');

        try {

            const resposta = await fetch('http://localhost:3000/usuarios/cadastrar', {

                method: 'POST',
                headers:{
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    name: String(name),
                    email: String(email),
                    password: String(password),
                }),
            });

            if(!resposta.ok){
                throw new Error(`Erro no servidor: ${resposta.status} `);
            }

            const data = await resposta.json();
            setStatus(data.message); 

            setEmail('');
            setName('');
            setPassword('');

        } catch (error) {
            console.log(error);
        };
    };

    return(
        <form onSubmit={handleSubmit} >

            <h2>Cadastro de usuario</h2>

            <input
                type="text"
                placeholder='Seu nome completo...'
                required
                id='nome'
                minLength={8}
                onChange={(e)=> setName(e.target.value)}
                value={name}
            />

            <input
                type="email"
                id="email"
                placeholder="Seu e-mail ficticio..."
                required
                onChange={(e)=> setEmail(e.target.value)}
                value={email}
            />

            <input
                type="password"
                id="password"
                placeholder="Sua senha..."
                required
                onChange={(e)=> setPassword(e.target.value)}
                value={password}
                minLength={8}
            />

            <button type="submit" >
                Cadastrar
            </button>

            <p> {status} </p>

        </form>
    );
};

export default Cadastro;