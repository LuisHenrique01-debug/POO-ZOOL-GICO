import Mamiferos  from "./Mamiferos.js";

class Cachorro extends Mamiferos{
        constructor(nome, sexo){
            super(nome, sexo);
        }

        emitirsom(){
            console.log(`${this.nome} fez auuu auuu!`);
            
        }

        sentar(){
            console.log(`${this.nome} está sentado ao seu lado`);
            
        }
};

export default Cachorro;