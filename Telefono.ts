export class Telefono {
    public color: string;
    public material: string;
    public tamanoPantalla: string;
    public almacenamientoInterno: string;
    public estaEncendido: boolean;

    constructor( color: string, material: string, tamanoPantalla: string, almacenamientoInterno: string) {
        this.color = color;
        this.material = material;
        this.tamanoPantalla = tamanoPantalla;
        this.almacenamientoInterno = almacenamientoInterno;
        this.estaEncendido = false; // Por defecto el teléfono nuevo está apagado
    }

    public encender(): void {
        if (!this.estaEncendido) {
            this.estaEncendido = true;
            console.log("El dispositivo se ha encendido correctamente.");
        } else {
            console.log("El dispositivo ya está en funcionamiento.");
        }
    }

    public guardarArchivo(nombreArchivo: string): void {
        if (this.estaEncendido) {
            console.log(`Guardando '${nombreArchivo}' en memoria de ${this.almacenamientoInterno}.`);
        } else {
            console.log("Error: Debes encender el dispositivo primero.");
        }
    }

    public obtenerInformacionSistema(): string {
        return `Teléfono color ${this.color} con pantalla de ${this.tamanoPantalla}.`;
    }

    public realizarLlamada(numero: string): void {
        if (this.estaEncendido) {
            console.log(`Llamando al número: ${numero}...`);
        } else {
            console.log("No se puede llamar, el teléfono está apagado.");
        }
    }

    public apagar(): void {
        this.estaEncendido = false;
        console.log("Cerrando sistema...");
    }
}