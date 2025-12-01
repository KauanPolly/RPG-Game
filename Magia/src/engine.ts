// LITERAL TYPES -- PERMITE PROGRAMAR COM TEXTOS

type Acao = "Atacar" | "Defender " | "Correr";
type Direcao = "Norte" | "Sul" | "Leste" | "Oeste";

// CRIAMOS NOVOS TIPOS COMBINANDO OS TEXTOS DE CIMA


type EventoDeMovimento = `${Acao}${Direcao}`;

// 2 REVISAO DE GENERICS E CONSTRAINTS


interface EntidadeBasica{
    id: number;
    nome: string;
}

class RepositorDeJogo<T extends EntidadeBasica> { // TEM QUE TER ID E NOME PELO MENOS
    private itens: T[] = [];
    adicionar(item: T): void{
        this.itens.push(item);
    
    }


    // 3. KEYOF TYPE OPERATOR -----

    //  K EXTENDS KEYOF T  FOR UM MONSTRO K SÓ PODE SER ID NOME OU VIDA

    buscaPorPrioridade<K extends keyof T>(chave: K, valor: T[K]): T | undefined{
        return this.itens.find(item => item[chave] === valor);
    
    }
}

// 4. TYPEOF TYPE OPERATOR E INDEXED ACCESS TYPES ---

const configuracaoPadrao = {
    dificuldade: "Dificil",
    volume:180 ,
    modoDebug: true
}

type ConfigJogo = typeof configuracaoPadrao;


// "Indexed Access": Pega o tipo de uma propriedade especifica.
// NivelDificuldade  sera apenas string

type NivelDificuldade = ConfigJogo["dificuldade"];


// --- 5. TIPOS CONDICIONAIS 

// UMA LOGICA IF ELSE PARA TIPOS

type CalcularRecompensa<T> =  T extends "Boss" ? "Arma Lendaria": "Poção Peuqena";

// APLICAÇÃO PRATICA

interface Inimigo extends EntidadeBasica{
    vida:number;
    tipo: "Minion" | "Boss";
} 

const bancoDeInimigo = new RepositorDeJogo<Inimigo>();

bancoDeInimigo.adicionar({ id: 1, nome: "Goblin", vida: 50, tipo: "Minion" });
bancoDeInimigo.adicionar({ id: 99, nome: "Rei Dragão", vida: 5000, tipo: "Boss" });


const busca = bancoDeInimigo.buscaPorPrioridade("nome","Goblin")

const movimentoHeroi: EventoDeMovimento = "AtacarNorte"; // FEZ UMA JUNÇÃO


function darRecompensa< T extends "Minion" | "Boss">(tipoDeInimigo: T): CalcularRecompensa<T>{
    if (tipoDeInimigo === "Boss"){
        return "Arma Lendaria" as any;
    }else{
        return "Poção Pequena" as any;
    }
}

const lootBoss = darRecompensa("Boss");
const lootMinion = darRecompensa("Minion");

console.log(`Busca encontrou: ${busca?.nome}`);
console.log(`Evento registrado: ${movimentoHeroi}`);
console.log(`Recompensa do Boss: ${lootBoss}`);







