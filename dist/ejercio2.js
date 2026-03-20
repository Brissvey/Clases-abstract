"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Vehiculo {
    constructor(dato) {
        this.dato = dato;
    }
}
class Carro extends Vehiculo {
    mover() {
        console.log("el carro de moueve a 100km/hr");
    }
}
class Moto extends Vehiculo {
    mover() { console.log("La moto se deplaza a 20 km.hr"); }
}
const carrito = new Carro("Honda");
carrito.mover();
//# sourceMappingURL=ejercio2.js.map