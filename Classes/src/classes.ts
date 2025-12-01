// --- 1. Herdando Interfaces ---
// Definimos um contrato: Todo lutador DEVE ter um método atacar.
interface Lutador {
    atacar(alvo: Personagem): void;
}

// --- 2. Classe Abstrata ---
// "abstract": Não pode dar 'new Personagem()'. Ela serve só de modelo para outras.
abstract class Personagem implements Lutador {
    
    // --- 3. Static Members ---
    // Pertence à CLASSE, não ao objeto. Compartilhado por todos.
    static totalPersonagens: number = 0;

    // --- 4. Propriedades Readonly e Visibilidade (Protected) ---
    // readonly: O ID nunca muda.
    // protected: Apenas esta classe e as FILHAS podem mexer (privado para fora).
    protected readonly id: number;
    
    // --- 5. Visibilidade Private ---
    // private: SÓ esta classe mexe. Nem as filhas acessam direto.
    private _vida: number;

    // --- 6. Constructor e Parameter Properties ---
    // Atalho do TS: Ao colocar 'public' no argumento, ele já cria e atribui a propriedade.
    constructor(
        public nome: string, 
        vidaInicial: number
    ) {
        this.id = Math.floor(Math.random() * 1000);
        this._vida = vidaInicial;
        
        // Acessando membro estático
        Personagem.totalPersonagens++;
    }

    // --- 7. Getters e Setters ---
    // Servem para controlar o acesso a propriedades privadas.
    get vida(): number {
        return this._vida;
    }

    set vida(novoValor: number) {
        if (novoValor < 0) {
            this._vida = 0;
            console.log(`${this.nome} morreu!`);
        } else {
            this._vida = novoValor;
        }
    }

    // Método abstrato: Obriga as filhas a implementarem sua versão.
    abstract gritoDeGuerra(): void;

    // Método comum
    receberDano(dano: number): void {
        // --- 8. O 'this' ---
        // Refere-se à instância atual (ao objeto que está sofrendo o dano)
        this.vida = this.vida - dano; // Usa o Setter automaticamente
    }

    // Assinatura da interface Lutador
    abstract atacar(alvo: Personagem): void;
}

// --- 9. Herança e Super ---
class Guerreiro extends Personagem {
    
    private forca: number;

    constructor(nome: string, forca: number) {
        // super(): Chama o construtor da classe pai (Personagem)
        super(nome, 100); 
        this.forca = forca;
    }

    // --- 10. Override de Métodos ---
    // Sobrescrevemos o método abstrato do pai.
    atacar(alvo: Personagem): void {
        console.log(`${this.nome} ataca com a espada!`);
        alvo.receberDano(this.forca);
    }

    gritoDeGuerra(): void {
        console.log("POR ASGARD!!!");
    }
}

class Mago extends Personagem {
    constructor(nome: string) {
        super(nome, 60); // Magos têm menos vida
    }

    atacar(alvo: Personagem): void {
        console.log(`${this.nome} lança uma bola de fogo!`);
        alvo.receberDano(20); // Dano fixo mágico
    }

    gritoDeGuerra(): void {
        console.log("O conhecimento é poder!");
    }
}

// --- 11. Generic Class ---
// Uma classe que serve de "caixa" para qualquer tipo de item.
class Bau<T> {
    private itens: T[] = [];

    guardar(item: T): void {
        this.itens.push(item);
    }

    listar(): T[] {
        return this.itens;
    }
}

// --- EXECUTANDO ---

console.log("--- BATALHA INICIADA ---");

const conan = new Guerreiro("Conan", 15);
const merlin = new Mago("Merlin");

// Class Expressions (menos comum, mas possível: criar classe numa variável)
const NpcGenerico = class extends Personagem {
    atacar(): void {}
    gritoDeGuerra(): void {}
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
const bauDeTesouro = new Bau<string>();
bauDeTesouro.guardar("Moeda de Ouro");
bauDeTesouro.guardar("Mapa");
console.log("Conteúdo do baú:", bauDeTesouro.listar());