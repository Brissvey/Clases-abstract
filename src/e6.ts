abstract class Notificacion{
    infromacion:string
    constructor(infromacion:string){
        this.infromacion=infromacion
    }
    abstract enviar(a:string):void
}

class Email extends Notificacion{
    enviar(Mensaje: string): void {
        console.log(`su notifiacion fue enviada por email ${Mensaje}`);
        
    }
}

class SMS extends Notificacion{
    enviar(Mensaje: string): void {
        console.log(`su notifiacion fue enviada por SMS${Mensaje}`);
        
    }
}
class WhatsApp extends Notificacion{
    enviar(Mensaje: string): void {
        console.log(`su notifiacion fue enviada por WhatsApp${Mensaje}`);
        
    }
}

let Brissvey = new Email("Hola")
Brissvey.enviar("hola spy Brissvey ")
let Matthew = new SMS("Hola1")
Matthew.enviar("Hola soy Matthew")
let sammy = new WhatsApp("Bris")
sammy.enviar("Hola soy Sammy")