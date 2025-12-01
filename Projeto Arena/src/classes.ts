// src/classes.ts
import { LogHabilidade, EmojiPersonagem } from "./decorators";
import { rolarDados, Item, Arma, Pocao, ehPocao } from "./utils";

// CLASSE GENÉRICA: Inventário
// T extends Item: Só aceita coisas que tenham id, nome e tipo.
export class Inventario<T extends Item> {
    private itens: T[] = [];

    adicionar(item: T): void {
        this.itens.push(item);
        console.log(`📦 [INVENTÁRIO] ${item.nome} foi guardado.`);
    }

    listar(): T[] {
        return this.itens;
    }

    usarItem(indice: number): T | null {
        if (indice >= 0 && indice < this.itens.length) {
            return this.itens.splice(indice, 1)[0]; // Remove e retorna o item
        }
        return null;
    }
}

// CLASSE ABSTRATA
export abstract class Personagem {
    
    @EmojiPersonagem("👤") // Decorator
    public nome: string;
    
    protected _vida: number;
    protected _forca: number;

    constructor(nome: string, vida: number, forca: number) {
        this.nome = nome;
        this._vida = vida;
        this._forca = forca;
    }

    // Getter
    get vida(): number {
        return this._vida;
    }

    // Setter com validação simples
    set vida(valor: number) {
        this._vida = valor < 0 ? 0 : valor;
    }

    receberDano(dano: number): void {
        this.vida -= dano;
        console.log(`${this.nome} recebeu ${dano} de dano! (Vida restante: ${this.vida})`);
    }

    estaVivo(): boolean {
        return this.vida > 0;
    }

    // Método abstrato: cada um ataca do seu jeito
    abstract atacar(alvo: Personagem): void;
}

// HERANÇA 1: O Jogador
export class Heroi extends Personagem {
    // Inventário Genérico (Só guarda Poções e Armas)
    public mochila = new Inventario<Arma | Pocao>();

    constructor(nome: string) {
        super(nome, 100, 15); // Vida 100, Força 15
    }

    @LogHabilidade
    atacar(alvo: Personagem): void {
        // Crítico: sorte
        const critico = Math.random() > 0.8 ? 2 : 1;
        const danoTotal = this._forca * critico;
        
        if (critico > 1) console.log("⚡ ATAQUE CRÍTICO!");
        
        console.log(`${this.nome} ataca com bravura!`);
        alvo.receberDano(danoTotal);
    }

    usarPocaoSeTiver(): void {
        const itens = this.mochila.listar();
        // Array.findIndex para achar uma poção
        const indexPocao = itens.findIndex(item => ehPocao(item));

        if (indexPocao !== -1) {
            const item = this.mochila.usarItem(indexPocao);
            // Type Guard (Narrowing)
            if (item && ehPocao(item)) {
                this.vida += item.curar;
                console.log(`💚 ${this.nome} usou ${item.nome} e curou ${item.curar} HP.`);
            }
        }
    }
}

// HERANÇA 2: O Inimigo
export class Monstro extends Personagem {
    constructor() {
        // Nomes aleatórios
        const nomes = ["Orc", "Goblin", "Troll"];
        const nomeSorteado = nomes[Math.floor(Math.random() * nomes.length)];
        super(nomeSorteado, rolarDados(40, 80), rolarDados(5, 12));
    }

    atacar(alvo: Personagem): void {
        console.log(`${this.nome} ruge e ataca furiosamente!`);
        alvo.receberDano(this._forca);
    }
}