"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class pago {
    constructor(Total) {
        this.Total = Total;
    }
}
class Efectivo extends pago {
    ProcesarPago(efectivo) {
        let exec = parseFloat(efectivo) - parseFloat(this.Total);
    }
}
class Tarjeta extends pago {
    ProcesarPago(saldo) {
        if (saldo >= this.Total) {
            let exec = parseFloat(saldo) - parseFloat(this.Total);
            let nuevosaldo = exec;
        }
        else {
            console.log("Declinadad");
        }
    }
}
class Transferencia extends pago {
    ProcesarPago(saldo) {
        let exec = parseFloat(this.Total) - parseFloat(this.Total);
        console.log(" ceunta a $" + exec);
    }
}
let precio = "100";
let p3 = new Transferencia(precio);
let p2 = new Tarjeta(precio);
let p1 = new Efectivo(precio);
p1.ProcesarPago("10");
p2.ProcesarPago("10");
p3.ProcesarPago("10");
//# sourceMappingURL=e5.js.map