// src/decorators.ts

// Method Decorator: Avisa quando uma habilidade é usada
export function LogHabilidade(target: any, key: string, descriptor: PropertyDescriptor) {
    const original = descriptor.value;
    descriptor.value = function (...args: any[]) {
        console.log(`\n>>> 🌟 Ativando habilidade: ${key.toUpperCase()}!`);
        return original.apply(this, args);
    };
}

// Property Decorator: Adiciona um ícone ao nome
export function EmojiPersonagem(emoji: string) {
    return function (target: any, key: string) {
        let val = target[key];
        
        const getter = () => val;
        const setter = (next: string) => {
            val = `${emoji} ${next} ${emoji}`;
        };

        Object.defineProperty(target, key, {
            get: getter,
            set: setter,
            enumerable: true,
            configurable: true
        });
    };
}