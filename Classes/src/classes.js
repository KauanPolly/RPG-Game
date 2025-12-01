"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
// --- 2. Classe Abstrata ---
// "abstract": Não pode dar 'new Personagem()'. Ela serve só de modelo para outras.
class Personagem {
    nome;
    // --- 3. Static Members ---
    // Pertence à CLASSE, não ao objeto. Compartilhado por todos.
    static totalPersonagens = 0;
    // --- 4. Propriedades Readonly e Visibilidade (Protected) ---
    // readonly: O ID nunca muda.
    // protected: Apenas esta classe e as FILHAS podem mexer (privado para fora).
    id;
    // --- 5. Visibilidade Private ---
    // private: SÓ esta classe mexe. Nem as filhas acessam direto.
    _vida;
    // --- 6. Constructor e Parameter Properties ---
    // Atalho do TS: Ao colocar 'public' no argumento, ele já cria e atribui a propriedade.
    constructor(nome, vidaInicial) {
        this.nome = nome;
        this.id = Math.floor(Math.random() * 1000);
        this._vida = vidaInicial;
        // Acessando membro estático
        Personagem.totalPersonagens++;
    }
    // --- 7. Getters e Setters ---
    // Servem para controlar o acesso a propriedades privadas.
    get vida() {
        return this._vida;
    }
    set vida(novoValor) {
        if (novoValor < 0) {
            this._vida = 0;
            console.log(`${this.nome} morreu!`);
        }
        else {
            this._vida = novoValor;
        }
    }
    // Método comum
    receberDano(dano) {
        // --- 8. O 'this' ---
        // Refere-se à instância atual (ao objeto que está sofrendo o dano)
        this.vida = this.vida - dano; // Usa o Setter automaticamente
    }
}
// --- 9. Herança e Super ---
class Guerreiro extends Personagem {
    forca;
    constructor(nome, forca) {
        // super(): Chama o construtor da classe pai (Personagem)
        super(nome, 100);
        this.forca = forca;
    }
    // --- 10. Override de Métodos ---
    // Sobrescrevemos o método abstrato do pai.
    atacar(alvo) {
        console.log(`${this.nome} ataca com a espada!`);
        alvo.receberDano(this.forca);
    }
    gritoDeGuerra() {
        console.log("POR ASGARD!!!");
    }
}
class Mago extends Personagem {
    constructor(nome) {
        super(nome, 60); // Magos têm menos vida
    }
    atacar(alvo) {
        console.log(`${this.nome} lança uma bola de fogo!`);
        alvo.receberDano(20); // Dano fixo mágico
    }
    gritoDeGuerra() {
        console.log("O conhecimento é poder!");
    }
}
// --- 11. Generic Class ---
// Uma classe que serve de "caixa" para qualquer tipo de item.
class Bau {
    itens = [];
    guardar(item) {
        this.itens.push(item);
    }
    listar() {
        return this.itens;
    }
}
// --- EXECUTANDO ---
console.log("--- BATALHA INICIADA ---");
const conan = new Guerreiro("Conan", 15);
const merlin = new Mago("Merlin");
// Class Expressions (menos comum, mas possível: criar classe numa variável)
const NpcGenerico = class extends Personagem {
    atacar() { }
    gritoDeGuerra() { }
};
conan.gritoDeGuerra();
merlin.gritoDeGuerra();
console.log(`Vida do Merlin antes: ${merlin.vida}`); // Usa o Getter
conan.atacar(merlin);
console.log(`Vida do Merlin depois: ${merlin.vida}`);
// Tentando hackear a vida (O Setter protege e não deixa ficar negativo, ou avisa morte)
merlin.vida = -50;
// Testando Static
console.log(`Total de personagens criados: ${Personagem.totalPersonagens}`);
// Testando Classe Genérica
const bauDeTesouro = new Bau();
bauDeTesouro.guardar("Moeda de Ouro");
bauDeTesouro.guardar("Mapa");
console.log("Conteúdo do baú:", bauDeTesouro.listar());
//# sourceMappingURL=classes.js.map