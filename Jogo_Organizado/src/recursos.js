"use strict";
// 1. EXPORTANDO VARIAVEIS
Object.defineProperty(exports, "__esModule", { value: true });
exports.versao = exports.Nome_Jogo = void 0;
exports.calcularCura = calcularCura;
exports.default = iniciarSistema;
exports.Nome_Jogo = "RPG Export";
exports.versao = "v1";
//3. EXPORTANDO FUNCOES
function calcularCura(pocao) {
    return `A Poção ${pocao.nome} restaurou ${pocao.cura} de vida`;
}
//4. EXPORTAÇÃO PADRÃO // usado quando queremos algo principal no arquivo
function iniciarSistema() {
    console.log("Carregando Modulo SIstema...........");
}
//# sourceMappingURL=recursos.js.map