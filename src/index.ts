import Pessoa from "./pessoa";


const Cirilo: Pessoa = new Pessoa("Cirilo", "Ciliro", 28, true, ["Rua A"]);
console.log(Cirilo.exibirNomeCompleto());
console.log(Cirilo.recuperarEndereco(0));
console.log(Cirilo);