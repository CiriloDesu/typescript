abstract class Pessoa {
     matricula: number = 0;
     nome: string;
     sobrenome: string;
     sexo: string = '';
     cpf: string = '';
     idade: number = 0;
     brasileiro: boolean = true;
     enderecos: string[] = [];

     static quantidadePessoas: number = 0;

     constructor(nome: string, sobrenome: string, sexo: string, cpf: string, idade: number, brasileiro: boolean, enderecos: string[]){
        this.nome = nome;
        this.sobrenome = sobrenome;
        this.sexo = sexo;
        this.cpf = cpf;
        this.idade = idade;
        this.brasileiro = brasileiro;
        this.enderecos = enderecos;
        Pessoa.quantidadePessoas++;
     }

      exibirNomeCompleto(): string {
        return `O nome completo é : ${this.nome} ${this.sobrenome}`;
}

    recuperarEndereco(posicao: number): string {
        return this.enderecos[posicao] ?? "Endereço não encontrado";
    }

    static getQuantidadePessoas(): number {
        return Pessoa.quantidadePessoas;
    }

    abstract gerarMatricula(): number;
 
}

export = Pessoa;