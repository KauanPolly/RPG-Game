// TYPE ALIAS

type id = string | number; // pode ser numero ou texto

//LITERAL TYPES

type ClasseHeroi = "Guerreiro" | "Mago";  // Heroi só pode ser um desses dois

// INTERFACES 

interface item{
    nome:| string;
    preco: number;
}

interface Heroi{
    id: id; // USANDO TYPE ALIAS
    nome: string;
    classe: ClasseHeroi;
    vida: number;

    // ARRAYS E SINTAXES DE ARRAYS

    inventario: string[]; // LISTA DE STRINGS
    listaDeFeiticos?: Array<string>;  // OUTRA FORMA DE ESCREVER GENERICS

    companheiro?: string;

    ouro: bigint;


}

// OBJETO E CRIANDO UM HEROI

const meuHeroi: Heroi = {
    id: "Hobbit",
    nome: "Bilbo Boseiro",
    classe: "Guerreiro",
    vida: 100,
    inventario: ["Poção","Espada"],
    ouro: 9000000000000000000000000n
};


// FUNÇÕES VOIDs: PARAMETROS, RETORNOS E OPCIONAIS

function adicionarItem(heroi: Heroi, novoItem: string, quantidade?: number): void {
    // Validação de Parametro Opcional
    // Se a quantidade não for informada, sera 1
    const qtdReal = quantidade || 1

    console.log(`Adicionando ${qtdReal}x ${novoItem} ao inventario de ${heroi.nome}....`);

    for( let i = 0 ; i < qtdReal; i++){
        heroi.inventario.push(novoItem);
    }
}

// FUNCOES ANONIMAS: TIPOS DE RETORNO


const descreverHeroi = function(heroi: Heroi): string {

    const ajudante = heroi.companheiro ? ` e tem um companheiro chamado ${heroi.companheiro}` :  "viaja sozinho" ;
    return `${heroi.nome} é um ${heroi.classe} com ${heroi.vida} de vida ${ajudante}.`;
}

// TIPO ANY ACEITA QUALQUER COISA 

function itemMisterioso(item: any){
    console.log("Recebi um Item Misterioso", item);

}


console.log("--- SISTEMA DE GUILDA ---");
console.log(descreverHeroi(meuHeroi));

adicionarItem(meuHeroi,"Anel do Poder",1);
console.log("Inventario atual: ", meuHeroi.inventario);

itemMisterioso(123);
itemMisterioso("PedraBrilahnte");

const segundoHeroi: Heroi = {
    id: "Ajudante",
    nome: "Sam",
    classe: "Guerreiro",
    vida: 100,
    inventario: ["Torta","Espada Elfíca"],
    ouro: 1000000n,
    companheiro: "Frodo Bolseiro"
}


console.log(descreverHeroi(segundoHeroi));