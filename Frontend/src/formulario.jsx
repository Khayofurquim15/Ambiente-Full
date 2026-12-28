import React from "react";
import { useState } from "react";

function Cadastro(){

    const [nome, setNome] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    function handleSubmit(evento){
        evento.preventDefault();
        console.log('formulario ok')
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
                onChange={(e)=> setNome(e.target.value)}
            />

            <input
                type="email"
                id="email"
                placeholder="Seu e-mail ficticio..."
                required
                onChange={(e)=> setEmail(e.target.value)}
            />

            <input
                type="password"
                id="password"
                placeholder="Sua senha..."
                required
                onChange={(e)=> setPassword(e.target.value)}
            />

            <button type="submit" >
                Cadastrar
            </button>

        </form>
    );
};

export default Cadastro;