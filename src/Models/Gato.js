import Mamiferos from "./Mamiferos.js";

class Gato extends Mamiferos {
    
        constructor(nome,sexo){
            super(nome, sexo);
    }

        emitirsom(){
            console.log(`${this.nome} Miou!`);
    }

        subirNaArvore(){
            console.log(`${this.nome} Subiu no pé de manga`);
    }
};

export default Gato;