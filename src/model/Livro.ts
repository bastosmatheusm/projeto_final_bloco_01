//atributos id, titulo, autor, preco

import { Colors } from "../util/Colors";
import { formatarMoeda } from "../util/Currency";

export abstract class Livro {
  //Atributos
  private _id: number;
  private _titulo: string;
  private _autor: string;
  private _editora: string;
  private _anoPublicacao: number;
  private _tipo: number;
  private _preco: number;

  //Metodo construtor
  constructor(
    id: number,
    titulo: string,
    autor: string,
    editora: string,
    anoPublicacao: number,
    tipo: number,
    preco: number,
  ) {
    this._id = id;
    this._titulo = titulo;
    this._autor = autor;
    this._editora = editora;
    this._anoPublicacao = anoPublicacao
    this._tipo = tipo;
    this._preco = preco;
  }

  
  public get id(): number {
    return this._id;
  }

  public get titulo(): string {
    return this._titulo;
  }

  public get autor(): string {
    return this._autor;
  }
  public get editora(): string {
    return this._editora;
  }
  public get anoPublicacao(): number {
    return this._anoPublicacao;
  }
  public get tipo(): number {
    return this._tipo;
  }
  public get preco(): number {
    return this._preco;
  }

  public set id(value: number) {
    this._id = value;
  }

  public set titulo(value: string) {
    this._titulo = value;
  }

  public set autor(value: string) {
    this._autor = value;
  }
  public set editora(value: string) {
    this._editora = value;
  }
  public set anoPublicacao(value: number) {
    this._anoPublicacao = value;
  }
  public set tipo(value: number) {
    this._tipo = value;
  }
  public set preco(value: number) {
    this._preco = value;
  }

  //Métodos auxiliares
  public visualizar(): void {
    let tipo: string;

    switch (this._tipo) {
      case 1:
        tipo = "Livro Físico";
        break;
      case 2:
        tipo = "Livro Digital";
        break;

      default:
        tipo = "Tipo inválido!";
        break;
    }

            console.log(Colors.fg.matrixGreenStrong,
                    "\n*****************************************************");
        console.log("                    DADOS DO LIVRO                     ");
        console.log("*****************************************************");
        console.log(`ID: ${this._id}`);
        console.log(`Título do livro: ${this._titulo}`);
        console.log(`Autor do livro: ${this._autor}`);
        console.log(`Editora: ${this._editora}`);
        console.log(`Ano de publicação: ${this._anoPublicacao}`);
        console.log(`Tipo do livro: ${tipo}`);
        console.log(`Preço do livro: ${formatarMoeda(this._preco)}`);
  }
}
