"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
let nome;
let sobrenome;
let nomecompleto;
let idade;
let brasileiro;
let enderecos;
nome = "Cirilo";
sobrenome = "Santos";
idade = 30;
brasileiro = false;
nomecompleto = nome + " " + sobrenome;
enderecos = ["Rua A", "Rua B", "Rua C"];
let exibirNomeCompleto = function () {
    return (`O nome completo é : ${nomecompleto}`);
};
let recuperarEndereco = function (posicao) {
    const endereco = enderecos[posicao];
    if (endereco === undefined) {
        throw new Error(`Endereço não encontrado na posição ${posicao}`);
    }
    return endereco;
};
console.log(exibirNomeCompleto());
console.log(recuperarEndereco(1));
//# sourceMappingURL=index.js.map