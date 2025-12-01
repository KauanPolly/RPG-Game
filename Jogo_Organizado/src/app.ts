import iniciar from "./recursos";

import { Nome_Jogo } from "./recursos";
import { versao } from "./recursos";

import { Pocao } from "./recursos";
import { calcularCura as usarPocao } from "./recursos";


import * as Bilbioteca from "./recursos";

// EXECUTAR

iniciar(); // Executa o export default

console.log(`Bem-vindo ao ${Nome_Jogo} (v${versao})`);

// Usando o tipo importado
const elixir: Pocao = {
    nome: "Elixir da Vida",
    cura: 50
};

// Usando a função renomeada (Alias)
console.log(usarPocao(elixir));

// Usando o Wildcard (import *)
console.log(`Verificando versão na biblioteca: ${versao}`);