import { Livro } from "./Livro";

export class LivroDigital extends Livro{
    private _tamanhoMB: number;
    private _formato: string;


	constructor(
    id: number,
    titulo: string,
    autor: string,
    editora: string,
    anoPublicacao: number,
    tipo: number,
    preco: number,
    tamanhoMB: number,
    formato: string) {
        super(id, titulo, autor, editora, anoPublicacao, tipo, preco);
		this._tamanhoMB = tamanhoMB;
		this._formato = formato;
	}


    /**
     * Getter tamanhoMB
     * @return {number}
     */
	public get tamanhoMB(): number {
		return this._tamanhoMB;
	}

    /**
     * Getter formato
     * @return {string}
     */
	public get formato(): string {
		return this._formato;
	}

    /**
     * Setter tamanhoMB
     * @param {number} value
     */
	public set tamanhoMB(value: number) {
		this._tamanhoMB = value;
	}

    /**
     * Setter formato
     * @param {string} value
     */
	public set formato(value: string) {
		this._formato = value;
	}

    //Método visualizar sobrescrito
    public visualizar(): void {
        super.visualizar();
        console.log(`Tamanho: ${this._tamanhoMB}MB`);
        console.log(`Formato do arquivo: ${this._formato}`);
        console.log("*****************************************************\n");
    }
}