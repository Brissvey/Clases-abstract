
abstract class empleado {
    salario:string;
    constructor(salario:string){
        this.salario=salario
    }
    abstract CalcularSalario(a:string):void
}
class Horas extends empleado{
    CalcularSalario(horas: string): void {
        let sueldo = parseFloat(this.salario)*parseFloat(horas)
    }
}
class fijo extends empleado{
    CalcularSalario(a: string): void {
        console.log(`El empleado gana $${this.salario}`);
        
    }
}
class comision extends empleado{
    CalcularSalario(porcentaje: string): void {
        let suedlo = parseFloat(this.salario)*parseFloat(porcentaje)
    }
}
let rand = "200"
let ob1= new Horas(rand);
let ob2= new fijo(rand);
let ob3= new comision(rand);

ob1.CalcularSalario("45")
ob2.CalcularSalario("45")
ob3.CalcularSalario("45")
