import Pessoa = require("./pessoa");

class Professor extends Pessoa{

    
    salario: number;

    constructor(nome: string, sobrenome: string, idade: number, brasileiro: boolean, enderecos: string[], sexo: string, cpf: string, salario: number){
        super(nome, sobrenome, sexo, cpf, idade, brasileiro, enderecos)
        this.matricula = this.gerarMatricula();
        this.salario = salario;
    }

    gerarMatricula(): number {
        let numero: number = Math.floor(Math.random() * (99999999 - 10000000 + 1) + 10000000)
        return Number(`${numero}`)
    }

    
}

export = Professor;