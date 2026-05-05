import Pessoa = require("./pessoa");
import Aluno = require("./aluno");
import Professor = require("./professor");



const felipe: Pessoa = new Aluno("Felipe", "José", 90,"33232", "masculino", true, ['Rua F'], "Sistemas de Informação", "Matriculado");
const luis: Pessoa = new Professor("Luis", "Santos", 56, false, ['Portugal'], "Masculino", "999.999.999-99", 1000)



console.log(felipe)
console.log(luis)
console.log("--------------------------")
console.log(Pessoa.getQuantidadePessoas());