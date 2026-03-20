"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Figura {
}
class Regtangulo extends Figura {
    area(base, Altura) {
        const area = parseFloat(base) * parseFloat(Altura);
        console.log(area);
    }
}
class Circulo extends Figura {
    area(pi, r) {
        const area = parseFloat(pi) * parseFloat(r) * parseFloat(r);
        console.log(area);
    }
}
class Cuadrado extends Figura {
    area(l) {
        const area = parseFloat(l) * parseFloat(l);
        console.log(area);
    }
}
const rec = new Regtangulo();
rec.area('10', '10');
const cir = new Circulo();
cir.area('10', '5');
const cua = new Cuadrado();
cua.area('40');
//# sourceMappingURL=e3.js.map