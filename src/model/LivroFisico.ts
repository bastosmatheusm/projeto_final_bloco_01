import { Livro } from "./Livro";

export class LivroFisico extends Livro{
    //Atributos específicos de Livro Físico
    private _estoque: number;
    private _peso: number;


	constructor(
    id: number,
    titulo: string,
    autor: string,
    editora: string,
    anoPublicacao: number,
    tipo: number,
    preco: number,
    estoque: number,
    peso: number) {
        super(id, titulo, autor, editora, anoPublicacao, tipo, preco);
		this._estoque = estoque;
		this._peso = peso;
	}

	public get estoque(): number {
		return this._estoque;
	}

	public get peso(): number {
		return this._peso;
	}

	public set estoque(value: number) {
		this._estoque = value;
	}

	public set peso(value: number) {
		this._peso = value;
	}

    //Método visualizar sobrescrito
    public visualizar(): void {
        super.visualizar();
        console.log(`Quantidade em estoque: ${this._estoque}`);
        console.log(`Peso do livro: ${this._peso.toFixed(1)}kg`);
        console.log("*****************************************************\n");
    }
}