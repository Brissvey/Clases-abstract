abstract class Transporte{
    distancia:string
    constructor(distancia:string){
        this.distancia=distancia
    }
    abstract CalcularCosto():void;
}

class taxi extends Transporte{
    CalcularCosto(): void {
        let percioPorKM = 10
        let precio = parseFloat(this.distancia)*percioPorKM
        console.log(`usted va a pagar ${precio}`);
        
    }
}

class autobus extends Transporte{
    CalcularCosto(): void {
        let percioPorKM = 5
        let precio = parseFloat(this.distancia)*percioPorKM
        console.log(`usted va a pagar ${precio}`);
        
    }
}

class uber extends Transporte{
    CalcularCosto(): void {
        let percioPorKM = 8
        let precio = parseFloat(this.distancia)*percioPorKM
        console.log(`usted va a pagar ${precio}`);
        
    }
}


let Brissvey = new taxi("20")
Brissvey.CalcularCosto();
let Brissvey1 = new uber("20")
Brissvey1.CalcularCosto();
let Brissvey2 = new autobus("20")
Brissvey2.CalcularCosto();