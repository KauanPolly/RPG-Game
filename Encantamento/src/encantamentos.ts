// --- DEFININDO OS DECORATORS (OS ENCANTAMENTOS) ---

// 1. Class Decorator
// Recebe o construtor da classe. Vamos adicionar um selo de "Lendário".
function EntidadeLendaria(constructor: Function) {
    console.log(`[SISTEMA] A classe ${constructor.name} foi abençoada pelos deuses!`);
    // Congela a classe para ninguém alterar seu protótipo (Opcional)
    Object.seal(constructor);
    Object.seal(constructor.prototype);
}

// 2. Method Decorator (Log de Habilidade)
// target: O protótipo da classe
// key: O nome do método (ex: "atacar")
// descriptor: A descrição da função (onde a mágica acontece)
function LogDeCombate(target: any, key: string, descriptor: PropertyDescriptor) {
    // Guardamos o método original numa variável
    const metodoOriginal = descriptor.value;

    // Sobrescrevemos o método com um novo
    descriptor.value = function (...args: any[]) {
        console.log(`>>> ⚔️ Preparando para usar: ${key.toUpperCase()}`);
        
        // Executamos o método original
        const resultado = metodoOriginal.apply(this, args);
        
        console.log(`>>> ✅ Ação ${key} finalizada com sucesso.`);
        return resultado;
    };
}

// 3. Property Decorator
// Vamos adicionar um emoji automaticamente ao nome da arma.
function IconeMagico(emoji: string) {
    // Isso é uma "Factory": Um decorator que recebe parâmetros
    return function (target: any, key: string) {
        let valor = target[key];

        // Criamos um getter e setter para interceptar o valor
        const getter = function () {
            return valor;
        };
        const setter = function (novoValor: string) {
            valor = `${emoji} ${novoValor} ${emoji}`;
            console.log(`[ENCANTAMENTO] A propriedade ${key} brilhou!`);
        };

        // Substitui a propriedade original
        Object.defineProperty(target, key, {
            get: getter,
            set: setter,
            enumerable: true,
            configurable: true
        });
    };
}

// 4. Acessor Decorator (Para Getters/Setters)
// Garante que o nível nunca seja negativo
function VerificarNivel(target: any, key: string, descriptor: PropertyDescriptor) {
    const originalSet = descriptor.set;

    descriptor.set = function (valor: number) {
        if (valor <= 0) {
            console.log("[ERRO] Nível inválido! Ajustando para 1.");
            originalSet?.call(this, 1);
        } else {
            originalSet?.call(this, valor);
        }
    };
}


// --- APLICANDO OS ENCANTAMENTOS ---

@EntidadeLendaria // Decorator de Classe
class HeroiSupremo {
    
    @IconeMagico("🔥") // Decorator de Propriedade
    arma: string;

    private _nivel: number = 1;

    constructor(nomeArma: string) {
        this.arma = nomeArma; // Isso vai disparar o setter do IconeMagico
    }

    // Decorator de Acessor (Validação)
    @VerificarNivel
    set nivel(valor: number) {
        this._nivel = valor;
    }

    get nivel() {
        return this._nivel;
    }

    // Múltiplos Decorators: O LogDeCombate vai rodar aqui
    @LogDeCombate 
    atacar(dano: number) {
        console.log(`CAUSANDO ${dano} DE DANO EXPLOSIVO!`);
    }

    @LogDeCombate
    curar() {
        console.log("Recuperando vida...");
    }
}

// --- EXECUTANDO ---
console.log("\n--- INICIANDO JOGO ---");

const heroi = new HeroiSupremo("Espada do Destino");

console.log("\n--- ATACANDO ---");
heroi.atacar(9999);

console.log("\n--- VERIFICANDO INVENTÁRIO ---");
// Veja que a arma ganhou emojis automaticamente
console.log(`Arma equipada: ${heroi.arma}`);

console.log("\n--- TESTANDO VALIDAÇÃO ---");
heroi.nivel = -5; // Tenta setar nível negativo
console.log(`Nível atual do herói: ${heroi.nivel}`);