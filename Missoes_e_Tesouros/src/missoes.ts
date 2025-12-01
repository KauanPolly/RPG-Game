/// 1 --- FUNÇÕES SEM RETORNO VOID E CALLBACKS
/// 'CALLBACK' É UMA FUNÇÃO QUE SERA EXECUTADA QUANDO A MISSÃO ACABAR.
/// () => VOID NÃO RETORNA NADA 

function iniciarMissao(nome: string, callback: ()=> void): void {
    console.log(`--- INICIANDO A MISSAO ${nome} ---`);
    console.log("---- MISSÃO EM ANDAMENTO.....");

    callback();
}

// 2 --- PARAMETRO DEFALUT E REST OPERATOR, SE NAO FOR PASSADO SERA "NORMAL"
/// ... OUTROS (REST OPERATOR) pega todo o resto dos argumentos e coloca num array()

function formarGrupo(lider: string, nivel: string = "Normal", ...outros: string[]) {
    console.log(`Grupo formado pelo líder ${lider}, (Dificuldade: ${nivel})`);
    console.log(`Membros Extras: ${outros.join(", ")}`);
}

// --- 3 --- GENERICS E CONSTRAINTS (O conceito mais poderoso) ---
// <T> é uma variavel para tipo. O TS vai "adivinhar" o tipo baseado no que passaram
//extends { id: number} é a CONSTRAIINT: o tipo T é obrigado a ter um id numerico.

function abrirBau<T extends {id: number}>(tesouro: T): void {
    console.log(`Voce abriu o Bau e encontrou um item ID#${tesouro.id}`);
    console.log(tesouro);
}

// -- 4 -- TIPO UNKNOWN ( SEGURANÇA MAXIMA) ---

function identificarArtefato(item: unknown){
    console.log("Analisando o Artefato Antigo .....");

    if(typeof item === "string" ){
        console.log(`É UM PERGAMINHO ANTIGO QUE DIZ .... "${item.toUpperCase()}"`);

    }else{
        console.log("Objeto Desconhecido");
    }
}

// 5 -- NEVER E DESTRUCTING ---- 

// 'never' É USADO PARA FUNÇÕES QUE NUNCA CHEGAM AO FIM ( OU TRAVAM OU TRAVAM O SCRIPT)

function falhaCritica(mensagem: string): never {
    throw new Error(`ERRO FATAL: ${mensagem}`);
}

// DESTRUCTING: Extraindo dados de um objeto

interface Recompensa {
    ouro: number;
    xp: number;
}


function receberRecompensa(premio: Recompensa){
    const {ouro,xp} = premio;
    console.log(`Voce Ganhou ${ouro} e ${xp}pontos de experiencia`);
}


// ------------- EXECUÇÃO ---------------------


iniciarMissao("Resgate Ciri", () => {
    console.log("SUCESSO!! O Rei foi salvo");
});

formarGrupo("Aragorn","Dificil","Boromir","Legolas","Gimnli");


abrirBau({ id: 1, nome: "Excalibur", dano: 100 });
// Passamos uma Poção (Tipos diferentes, mas ambos têm ID, então funciona!)
abrirBau({ id: 2, tipo: "Cura", forca: 50 });



identificarArtefato("Mapa do Tesouro");

receberRecompensa({ouro: 1000, xp: 1000});





