// 1 - READ ONLY E PROPRIEDADES OPCIONAIS


interface itemBasico {
    readonly id: number; // SOMENTE LEITURA. NUNCA PODE SER ALTERADO
    nome: string;
    descricao?: string; // OPCIONAL NEM TODO ITEM TEM DESCRIÇÃO
}


// 2 - HERANCA DE ITNERFACES
// A 'Arma' herda tudo de 'ItemBasico' e adiciona 'Dano'
interface Arma extends itemBasico {

    tipo: "Espada"| "Arco" | "Machado";
    dano: number;
}

// 3 - INDEX SIGNATURE (ASSINATURA DE INDICE)
// USAMOS QUANDO NAO SABEMOS O NOME DAS PROPRIEDADES, MAS SABEMOS O TIPO.

interface AtributosPersonagem {
    [key: string]: number; 
}

// 4 - TIPOS DE INTERSEÇÃO
// OPERADOR & E FUNDE TIPOS EM UM SÓ

interface ElementoMagico {
    elemento: "Fogo" | "Gelo" | "Raio";
    mana: number;
}

type ArmaMagica = Arma & ElementoMagico; // TERA TODAS PROPRIEDADES DAS DUAS

// - 5 TUPLAS E READONLY

type coordenadas = [number,number,string];

const missoesLendarias: readonly string[] = ["Matar Dragão", "Salvar a Princesa"];


// APLICAÇÃO 

function criarArmaMagica(arma: ArmaMagica) {
    console.log(`FORJANDO: ${arma.nome} (Dano: ${arma.dano} | Elemento: ${arma.elemento})`);
    
    // Testando o Readonly (Se descomentar a linha abaixo, dá erro!)
    // arma.id = 999; // ERRO: Cannot assign to 'id' because it is a read-only property.
}

function moverPersonagem(local: coordenadas) {
    // Destructuring de Tupla
    const [x, y, lugar] = local;
    console.log(`Viajando para ${lugar} na posição X:${x} Y:${y}`);
}

function mostrarAtributos(stats: AtributosPersonagem) {
    console.log("--- Atributos Atuais ---");
    // Como usamos Index Signature, podemos iterar sobre as chaves
    for (const key in stats) {
        console.log(`${key.toUpperCase()}: ${stats[key]}`);
    }
}

//EXECUTANDO ----------


const EspadaDoRei: ArmaMagica = {
    id: 1, 
    nome: "Espada do Rei", 
    descricao: "Espada do antigo Rei", 
    tipo: "Espada",
    dano: 20,
    elemento: "Fogo",
    mana:50
}


criarArmaMagica(EspadaDoRei);

//2 USANDO TUPLAS

const vilaInicial: coordenadas = [10,25,"Condado"];
moverPersonagem(vilaInicial);

//3 - INDEX SIGNATURE

const meuStatus: AtributosPersonagem = {
    forca: 80,
    agilidade: 45,
    inteligencia: 120,
    sorte: 19
}

mostrarAtributos(meuStatus);

console.log("Missões fixas:", missoesLendarias);