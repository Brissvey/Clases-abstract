"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class empleado {
    constructor(salario) {
        this.salario = salario;
    }
}
class Horas extends empleado {
    CalcularSalario(horas) {
        let sueldo = parseFloat(this.salario) * parseFloat(horas);
    }
}
class fijo extends empleado {
    CalcularSalario(a) {
        console.log(`El empleado gana $${this.salario}`);
    }
}
class comision extends empleado {
    CalcularSalario(porcentaje) {
        let suedlo = parseFloat(this.salario) * parseFloat(porcentaje);
    }
}
let rand = "200";
let ob1 = new Horas(rand);
let ob2 = new fijo(rand);
let ob3 = new comision(rand);
ob1.CalcularSalario("45");
ob2.CalcularSalario("45");
ob3.CalcularSalario("45");
//# sourceMappingURL=e4.js.map