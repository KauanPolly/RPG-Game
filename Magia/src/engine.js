"use strict";
// LITERAL TYPES -- PERMITE PROGRAMAR COM TEXTOS
Object.defineProperty(exports, "__esModule", { value: true });
class RepositorDeJogo {
    itens = [];
    adicionar(item) {
        this.itens.push(item);
    }
    // 3. KEYOF TYPE OPERATOR -----
    //  K EXTENDS KEYOF T  FOR UM MONSTRO K SÓ PODE SER ID NOME OU VIDA
    buscaPorPrioridade(chave, valor) {
        return this.itens.find(item => item[chave] === valor);
    }
}
// 4. TYPEOF TYPE OPERATOR E INDEXED ACCESS TYPES ---
const configuracaoPadrao = {
    dificuldade: "Dificil",
    volume: 180,
    modoDebug: true
};
const bancoDeInimigo = new RepositorDeJogo();
bancoDeInimigo.adicionar({ id: 1, nome: "Goblin", vida: 50, tipo: "Minion" });
bancoDeInimigo.adicionar({ id: 99, nome: "Rei Dragão", vida: 5000, tipo: "Boss" });
const busca = bancoDeInimigo.buscaPorPrioridade("nome", "Goblin");
const movimentoHeroi = "AtacarNorte"; // FEZ UMA JUNÇÃO
function darRecompensa(tipoDeInimigo) {
    if (tipoDeInimigo === "Boss") {
        return "Arma Lendaria";
    }
    else {
        return "Poção Pequena";
    }
}
const lootBoss = darRecompensa("Boss");
const lootMinion = darRecompensa("Minion");
console.log(`Busca encontrou: ${busca?.nome}`);
console.log(`Evento registrado: ${movimentoHeroi}`);
console.log(`Recompensa do Boss: ${lootBoss}`);
//# sourceMappingURL=engine.js.map