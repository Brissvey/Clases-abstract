"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
//ejercio 1 
class Animal {
    constructor(nombre) {
        this.nombre = nombre;
    }
    comer() {
        console.log(this.nombre + "esta comiedno");
    }
}
class Perro extends Animal {
    hacerSonido() {
        console.log("Guau");
    }
}
class gato extends Animal {
    hacerSonido() {
        console.log("miau");
    }
}
const perro = new Perro("Firulais");
perro.comer();
perro.hacerSonido();
//# sourceMappingURL=e1.js.map