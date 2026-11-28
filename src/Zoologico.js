import Gato from "./Models/Gato.js";
import Cachorro from "./Models/Cachorro.js";
import Humano from "./Models/Humano.js";
import Mamiferos from "./Models/Mamiferos.js";

const Humano1 = new Humano("Luis",96, "M" )
const Cachorro1 = new Cachorro("Bolt", "M")
const Gato1 = new Gato("Rengar", "M")

Humano1.emitirsom();
Cachorro1.emitirsom();
Gato1.emitirsom();

Humano1.rodopiar();

Cachorro1.sentar();

Gato1.subirNaArvore();