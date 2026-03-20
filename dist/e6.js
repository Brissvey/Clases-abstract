"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Notificacion {
    constructor(infromacion) {
        this.infromacion = infromacion;
    }
}
class Email extends Notificacion {
    enviar(Mensaje) {
        console.log(`su notifiacion fue enviada por email ${Mensaje}`);
    }
}
class SMS extends Notificacion {
    enviar(Mensaje) {
        console.log(`su notifiacion fue enviada por SMS${Mensaje}`);
    }
}
class WhatsApp extends Notificacion {
    enviar(Mensaje) {
        console.log(`su notifiacion fue enviada por WhatsApp${Mensaje}`);
    }
}
let Brissvey = new Email("Hola");
Brissvey.enviar("hola spy Brissvey ");
let Matthew = new SMS("Hola1");
Matthew.enviar("Hola soy Matthew");
let sammy = new WhatsApp("Bris");
sammy.enviar("Hola soy Sammy");
//# sourceMappingURL=e6.js.map