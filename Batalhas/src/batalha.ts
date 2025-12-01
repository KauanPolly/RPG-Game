// NARROWINGS

// 1 InstaceOf 

class Monstro {
    nome: string;
    constructor(nome: string) {
        this.nome = nome;
    }
}

class Boss extends Monstro {
    ataqueEspecial: string;
    constructor(nome: string) {
        super(nome);
        this.ataqueEspecial = "Sopro de Fogo";
    }
}

// 2 Interfaces PARA usar IN


interface Espada {
    dano: number;
    lamina: string;
}

interface Pocao{
    cura: number;
    frasco: string;
}

// APLICAÇÃO DOS CONCEITOS DE NARROWING


//FUNÇÃO 1 typeof Type Guard
// Recebe um ataque que pode ser Dano Fisico (number) ou Magico (string)

function processarAtaque(ataque: number | string){
    console.log("Recebendo o ataque ...");

    // FAZER CHECAGEM COM typeof
    if(typeof ataque === "number"){
        console.log(`Ai Recebi ${ataque} pontos de dano fisico`);
    }
    else{
        // SE NAO FOR NUMERO É STRING
        console.log(`O inimigo lançou um feitiço de "${ataque.toUpperCase()}"!!!!`)
    }
}

// FUNÇÃO 2 Operador 'in '

function usarItem(item: Espada | Pocao){
    if("dano" in item){
        // SE TEM DANO, É ESPADA
        console.log(`Voce brandiu a espada de ${item.lamina} causando ${item.dano}`);

    }
    else{
        // SE NAO TEM DANO, É OPÇÃO
        console.log(`Voce bebeu a poção do frasco ${item.frasco} e curou ${item.cura}`);

    }
}

// FUNÇÃO 3 instaceof
// VERIFICA SE O INIMIGO É UMA INSTACIA DA CLASSE BOSS OU MONSTRO COMUM

function encararInimigo(Inimigo: Monstro | Boss){
    if(Inimigo instanceof Boss){

        console.log(`CUIDADO É O BALROG ${Inimigo.nome}! CORRA!!!`);
        console.log(`Ele vai usar ${Inimigo.ataqueEspecial}`);
    }
    else{
        console.log(`Apenas um ${Inimigo.nome} comum. Vamos lutar`);
    }
}


// FUNÇÃO 4 CHECANDO SE O VALOR EXISTE

function abrirBau(loot?: string | null){
    if(loot){
        console.log(`Voce encontrou: ${loot}`);
    }
    else{
        console.log("O bau esta vazio");
    }
}

//EXECUTANDO TESTES

console.log("----- 1 - Type Of---------");
processarAtaque(50);
processarAtaque("Bola de Fogo");

console.log("----- 2 - Operator in -----");
const excalibur: Espada = {dano: 150, lamina: "Ferro"};
const elixir: Pocao = {cura: 150, frasco: "Vidro"};
usarItem(excalibur);
usarItem(elixir);

console.log("----- 3 -  Instance Of ------ ");
const goblin = new Monstro("Goblin");
const dragao = new Boss("Balrog");

encararInimigo(goblin);
encararInimigo(dragao);

console.log( " ----- 4 - Checando Valor -----");
abrirBau("Moedas de Ouro");
abrirBau(null);






