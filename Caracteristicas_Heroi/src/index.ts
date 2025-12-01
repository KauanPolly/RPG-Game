// Type Annotation
// Aqui nós dizemos EXPLICITAMENTE tipo de dado que é 

let nomeHeroi: string = "Aragorn";

// Type Inneference
//  não se diz o tipo de dados, o proprio typescript sabe o que é 

let pontosDeVida = 100;

// Primitives Types
// Aceita inteiros e decimais

let forca: number  = 85.5;

// Boolean 

let temMagia: boolean = false;
let estaVivo: boolean = true;

function mostrarFicha(): void {
    console.log("--- FICHA DE PERSONAGEM ---");
    console.log('Nome:' + nomeHeroi);
    console.log('Pontos de Vida:' + pontosDeVida);
    console.log('Força:' + forca);
    console.log('Tem Magia? :' + temMagia);
    console.log('Esta Vivo? :' + estaVivo);

    if (temMagia){
        console.log("Classe Mago");
    }
    else{
        console.log("Classe Guerreiro");
    }
}   


mostrarFicha()


