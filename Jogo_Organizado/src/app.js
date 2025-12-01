"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const recursos_1 = __importDefault(require("./recursos"));
const recursos_2 = require("./recursos");
const recursos_3 = require("./recursos");
const recursos_4 = require("./recursos");
const recursos_5 = require("./recursos");
const Bilbioteca = __importStar(require("./recursos"));
// EXECUTAR
(0, recursos_1.default)(); // Executa o export default
console.log(`Bem-vindo ao ${recursos_2.Nome_Jogo} (v${recursos_3.versao})`);
// Usando o tipo importado
const elixir = {
    nome: "Elixir da Vida",
    cura: 50
};
// Usando a função renomeada (Alias)
console.log((0, recursos_5.calcularCura)(elixir));
// Usando o Wildcard (import *)
console.log(`Verificando versão na biblioteca: ${recursos_3.versao}`);
//# sourceMappingURL=app.js.map