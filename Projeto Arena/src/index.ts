import { Heroi, Monstro} from "./classes";
import {esperar, Arma, Pocao} from "./utils";


async function IniciarBatalha(){
    console.log("⚔️ --- BEM-VINDO À ARENA LENDÁRIA --- ⚔️");

    const heroi = new Heroi ("Aragorn");

    const espada: Arma = { id: 1, nome: "Espada de Aço", tipo: "Arma", dano: 20 };
    const pocao: Pocao = { id: 2, nome: "Poção de Vida Pequena", tipo: "Pocao", curar: 30 };

    heroi.mochila.adicionar(espada);
    heroi.mochila.adicionar(pocao);

    const monstro = new Monstro ();
    console.log(`\nUm ${monstro.nome} selvagem apareceu com ${monstro.vida} HP!`);

    await esperar(1000);

    let turno = 1;
    while (heroi.estaVivo() && monstro.estaVivo()){

        console.log(`\n--- TURNO ${turno} ---`);

        heroi.atacar(monstro);
        if( !monstro.estaVivo()) break;

        await(1000);

        monstro.atacar(heroi);


        if (heroi.vida < 30 && heroi.estaVivo()){
            console.log("\n⚠️ Vida crítica! Tentando achar poção...");
            await esperar(500);
            heroi.usarPocaoSeTiver();
        }

        await esperar(1000);
        turno ++;

    }

    console.log("\n--- FIM DA BATALHA ---");
    if (heroi.estaVivo()) {
        console.log(`🏆 VITÓRIA! ${heroi.nome} derrotou o ${monstro.nome}!`);
    } else {
        console.log(`💀 DERROTA... ${heroi.nome} caiu em combate.`);
    }

}

IniciarBatalha();