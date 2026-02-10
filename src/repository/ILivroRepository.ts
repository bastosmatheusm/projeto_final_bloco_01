import { Livro } from "../model/Livro";

export interface ILivroRepository{

    //Métodos do CRUD
    cadastrar(livro: Livro): void;
    listarTodosLivros(): void;
    buscarPorId(id: number): void;
    atualizar(livro: Livro): void;
    deletar(id: number): void;
}