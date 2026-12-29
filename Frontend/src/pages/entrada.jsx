import React from "react";
import Login from "../components/login";
import Cadastro from "../components/formulario";

function Entrada(){
    return(
        <div>
            <h1>Área de autenticação</h1>

            <Login />

            <h2>Não possui uma conta? Crie uma.</h2>

            <Cadastro />

        </div>
    );
};

export default Entrada;