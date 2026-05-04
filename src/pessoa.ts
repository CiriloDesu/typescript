class Pessoa {
     nome: string;
     sobrenome: string;
     idade: number;
     brasileiro: boolean;
     enderecos: string[];

     constructor(nome: string, sobrenome: string, idade: number, brasileiro: boolean, enderecos: string[]){
        this.nome = nome;
        this.sobrenome = sobrenome;
        this.idade = idade;
        this.brasileiro = brasileiro;
        this.enderecos = enderecos;
     }

      exibirNomeCompleto(): string {
        return `O nome completo é : ${this.nome} ${this.sobrenome}`;
}

    recuperarEndereco(posicao: number): string {
        return this.enderecos[posicao] ?? "Endereço não encontrado";
    }
 
}

export = Pessoa;