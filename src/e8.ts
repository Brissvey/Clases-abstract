abstract class producto{
    precio:string
    constructor(precio:string){
        this.precio=precio
    }
    abstract CalcularPrecioFinal():void;
}

class electronico extends producto{
    CalcularPrecioFinal(): void {
        let impuesto = parseFloat(this.precio)*0.13
        let total = parseFloat(this.precio)+impuesto
        console.log(`Usted va a pagar ${total}`);
        
    }
}

class ropa extends producto{
    CalcularPrecioFinal(): void {
        let descuento = parseFloat(this.precio)*0.10
        let total = parseFloat(this.precio)-descuento
        console.log(`usted va a pagar ${total}`);
        
    }
}

class comida extends producto{
    CalcularPrecioFinal(): void {
        console.log(`usted va a pagar ${this.precio}`);
        
    }
}
let Brissvey = new electronico("200")
Brissvey.CalcularPrecioFinal();

let Matthew = new ropa("300")
Matthew.CalcularPrecioFinal();

let Sammy = new comida("500")
Sammy.CalcularPrecioFinal();