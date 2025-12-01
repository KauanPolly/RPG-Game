export interface Item {
    id: number;
    nome: string;
    tipo: "Arma" | "Pocao";
}

export interface Arma extends Item {
    tipo: "Arma";   // <--- CORREÇÃO 1: Antes estava "Pocao"
    dano: number; 
}

export interface Pocao extends Item {
    tipo: "Pocao";
    curar: number;  // <--- CORREÇÃO 2: Antes estava "dano", mudamos para "curar"
}

// TYPE GUARD VERIFICA UM ITEM
export function ehPocao(item: Item): item is Pocao {
    return item.tipo === "Pocao";
}

// GERAR NUMEROS ALEATORIOS
export function rolarDados (min: number, max: number): number {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}

export async function esperar(ms: number): Promise<void>{
    return new Promise(resolve => setTimeout(resolve, ms));
}