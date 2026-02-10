import { Livro } from "../model/Livro";
import { ILivroRepository } from "../repository/ILivroRepository";
import { Colors } from "../util/Colors";
import { Input } from "../util/Input";

export class LivroController implements ILivroRepository{

    private listaLivros = new Array<Livro>();

    public id: number = 0;
    cadastrar(livro: Livro): void {
        this.listaLivros.push(livro);
        console.log(`\nO livro ${livro.titulo} foi cadastrado com sucesso!`);
    }

    listarTodosLivros(): void {
        for (let livro of this.listaLivros) {
            livro.visualizar();
        }
    }

    buscarPorId(id: number): void {
        const buscaLivro = this.buscarNoArray(id);
        if (buscaLivro !== null) {
            buscaLivro.visualizar();
        } else {
            console.log(Colors.fg.red, "\nLivro não encontado!", Colors.reset);
        }
    }

    atualizar(livro: Livro): void {
        const buscaLivro = this.buscarNoArray(livro.id);
        if(buscaLivro !== null){
            this.listaLivros[this.listaLivros.indexOf(buscaLivro)] = livro;
            console.log(`\nO Livro ${livro.titulo} foi atualizado com Sucesso!`);
        }
        else {
            console.log(`\nLivro não encontado!`);
        }
    }

    deletar(id: number): void {
        const buscaLivro = this.buscarNoArray(id);

        if(buscaLivro !== null){
            
            let confirmarDelecao: string;
            console.log("Para confirmar deleção, digite título completo do livro:", buscaLivro.titulo);
            confirmarDelecao = Input.question("");
            if (confirmarDelecao.trim().toLowerCase() === buscaLivro.titulo.trim().toLowerCase()) {
            this.listaLivros.splice(this.listaLivros.indexOf(buscaLivro), 1);
            console.log(Colors.fg.matrixGreenStrong, `\nO livro ID ${id} foi deletado com sucesso!`, Colors.reset);
                
            }else{
                console.log("Nome incorreto. Operação cancelada.");

            }

        }
        else{
            console.log(Colors.fg.red, "\nLivro não encontrado!", Colors.reset);
        }
    }
    //Métodos auxiliares
    public gerarId(): number{
        return ++ this.id;
    }

    public buscarNoArray(id: number): Livro | null{
        for (let livro of this.listaLivros) {
            if (livro.id === id) {
                return livro;
            }
            
        }
        return null;
    }
}