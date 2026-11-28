import Mamiferos from "./Mamiferos.js";

class Humano extends Mamiferos {


        constructor(nome, idade, sexo){
            super(nome, sexo);
            this.idade = idade;
        }

        emitirsom(){
            console.log(`Boa tarde, eu ${this.nome} falo abobrinha na net...`);
            
        }

        rodopiar(){
            console.log(`${this.nome} Deu um giro vertical muito maneiro!!`);
            
        }
};

export default Humano;

