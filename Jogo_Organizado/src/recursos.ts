// 1. EXPORTANDO VARIAVEIS

export const Nome_Jogo = "RPG Export"
export const versao = "v1"

//2. EXPORTANDO INTERFACES E TIPOS

export interface Pocao {
    nome: string;
    cura: number;
}

//3. EXPORTANDO FUNCOES

export function calcularCura(pocao: Pocao): string {
    return `A Poção ${pocao.nome} restaurou ${pocao.cura} de vida`;
}


//4. EXPORTAÇÃO PADRÃO // usado quando queremos algo principal no arquivo

export default function iniciarSistema(){
    console.log("Carregando Modulo SIstema...........")
}


