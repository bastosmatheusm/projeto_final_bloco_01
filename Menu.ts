import { LivroDigital } from "./src/model/LivroDigital";
import { LivroFisico } from "./src/model/LivroFisico";
import { Colors } from "./src/util/Colors";
import { Input } from "./src/util/Input";
import { LivroController } from "./src/controller/LivroController";
import { formatarMoeda } from "./src/util/Currency";

//Cria um objeto global da classe LivroController
const livros = new LivroController();

//Cria um array contendo os tipos de livro
const tipoLivros = [`Livro Físico`, `Livro Digital`];

export function main() {
  let opcao: number;

  criarLivrosTeste();
    //***** Testes das Classes LivroFísico e LivroDigital *****

    // console.log(Colors.fg.matrixGreenStrong,`\nTestes - Classe Livro Físico`, Colors.reset);
    // const lf1 = new LivroFisico(1,"Memórias Póstumas de Brás Cubas", "Machado de Assis", "Tipografia Nacional", 1881, 1, 47.23, 10, 0.3);
    // lf1.visualizar();

    // console.log("\nTestes - Classe Digital");
    // const ld1 = new LivroDigital(2, "A Sociedade do Anel", "J. R. R. Tolkien", "HarperCollins", 2022, 2, 37.90, 17, "ePUB");
    // ld1.visualizar();

  while (true) {
    console.log(
      Colors.bg.black,
      Colors.fg.matrixGreenStrong,
      "\n*****************************************************",
);
    console.log("                                                     ");
    console.log("                  LIVRARIA MATRIX                    ");
    console.log("                                                     ");
    console.log("*****************************************************");
    console.log("                                                     ");
    console.log("            1 - Cadastrar livro                      ");
    console.log("            2 - Listar livros                        ");
    console.log("            3 - Buscar livro por ID                  ");
    console.log("            4 - Atualizar livro                      ");
    console.log("            5 - Deletar livro                        ");
    console.log("            0 - Sair                                 ");
    console.log("                                                     ");
    console.log("*****************************************************");
    console.log(
      "                                                     ",
      Colors.reset,
    );

    console.log("Entre com a opção desejada: ");
    opcao = Input.questionInt("");

    if (opcao === 0) {
      console.log(
        Colors.fg.matrixGreenStrong,
        "\nLivraria Matrix - Aqui você se desconecta!",
      );
      sobre();
      console.log(Colors.reset, "");
      process.exit(0);
    }

    switch (opcao) {
      case 1:
        console.log( Colors.fg.whitestrong, "\n\nCadastrar livro\n\n", Colors.reset);
        cadastrar();
        keyPress();
        break;
      case 2:
        console.log(Colors.fg.whitestrong, "\n\nListar livros\n\n", Colors.reset);
        listarTodosLivros();
        keyPress();
        break;
      case 3:
        console.log(Colors.fg.whitestrong,"\n\nBuscar livro por ID\n\n",Colors.reset);
        buscarPorId();
        keyPress();
        break;
      case 4:
        console.log(Colors.fg.whitestrong,"\n\nAtualizar livro\n\n",Colors.reset);
        atualizar();
        keyPress();
        break;
      case 5:
        console.log(Colors.fg.whitestrong,"\n\nDeletar livro\n\n",Colors.reset);
        console.log("Digite o ID do livro:");
        const id = Input.questionInt("");
        livros.deletar(id);
        keyPress();
        break;
      default:
        console.log(Colors.fg.whitestrong, "\nOpção Inválida!\n", Colors.reset);

        keyPress();
    }
  }
}

//Opção 1: Cadastrar Livro
function cadastrar(){
    console.log("Digite a ID do livro: ");
    const id = Input.questionInt("");

    console.log("Digite o título do livro: ");
    const titulo = Input.question("");

    console.log("Digite o autor do livro: ");
    const autor = Input.question("");

    console.log("Digite a editora do livro: ");
    const editora = Input.question("");

    console.log("Digite o ano de publicação do livro: ");
    const anoPublicacao = Input.questionInt("");

    console.log("Selecione o tipo de livro: ");
    const tipo = Input.keyInSelect(tipoLivros, "", {cancel: false}) + 1;

    console.log("Digite o preço do livro: ")
    const preco = Input.questionFloat("");

    switch (tipo) {
        case 1:
            console.log("Digite a quantidade em estoque: ");
            const estoque = Input.questionInt("");

            console.log("Digite o peso do livro: ");
            const peso = Input.questionFloat("");
            livros.cadastrar(new LivroFisico(livros.gerarId(), titulo, autor, editora, anoPublicacao, tipo, preco, estoque, peso));
            break;
        case 2:
            console.log("Digite o tamanho em MB: ");
            const tamanhoMB = Input.questionFloat("");

            console.log("Digite o formato do arquivo: ");
            const formato = Input.questionFloat("");

            break;
    }
}

//Opção 2: Listar livros
function listarTodosLivros(): void{
    livros.listarTodosLivros();
}

//Opção 3: Buscar livro por Id
function buscarPorId(): void{
    console.log("Digite a Id do livro: ");
    const id = Input.questionInt("");
    livros.buscarPorId(id);
}

//Opção 4: Atualizar dados de um livro
function atualizar(): void{
    console.log("Digite a ID do livro: ");
    const id = Input.questionInt("");

    const livro = livros.buscarNoArray(id);

    if(livro !== null){

        //Guarda os valores atuais do livro
        let id = livro.id
        let titulo = livro.titulo;
        let autor = livro.autor;
        let editora = livro.editora;
        let anoPublicacao = livro.anoPublicacao;
        const tipo = livro.tipo;
        let preco = livro.preco;

        //Atualização do Id
        console.log(`\nId atual: ${id}`);
        console.log("Digite o número do novo Id: ");
        console.log("Pressione o ENTER para manter o valor atual");
        id = Input.questionInt("", { defaultInput: id });

        //Atualização do titulo
        console.log(`\nTítulo atual do livro: ${titulo}`);
        console.log("Digite o novo título: ");
        console.log("Pressione o ENTER para manter o valor atual");
        titulo = Input.question("", { defaultInput: titulo });

        //Atualização do autor
        console.log(`\nAutor atual do livro: ${autor}`);
        console.log("Digite o novo autor: ");
        console.log("Pressione o ENTER para manter o valor atual");
        autor = Input.question("", { defaultInput: autor });

        //Atualização da editora
        console.log(`\nEditora atual do livro: ${autor}`);
        console.log("Digite a nova editora: ");
        console.log("Pressione o ENTER para manter o valor atual");
        editora = Input.question("", { defaultInput: editora });

        //Atualização do preço
        console.log(`\nPreço atual: ${formatarMoeda(preco)}`);
        console.log("Digite o novo preço: ");
        console.log("Pressione o ENTER para manter o valor atual");
        preco = Input.questionFloat("", { defaultInput: preco });

        //Atualização do ano de publicação
        console.log(`\nAno de publicação atual: ${anoPublicacao}`);
        console.log("Digite o novo ano de publicação: ");
        console.log("Pressione o ENTER para manter o valor atual");
        anoPublicacao = Input.questionInt("", { defaultInput: anoPublicacao });

        // Atualização do Tipo
        switch(tipo){
            case 1: { // Livro Fisico
                    let estoque: number = (livro as LivroFisico).estoque;
                    let peso: number = (livro as LivroFisico).peso

                    // Atualização do estoque
                    console.log(`\nEstoque: ${estoque}`);
                    console.log("Digite a nova quantidade do estoque: ");
                    console.log("Pressione o ENTER para manter o valor atual");
                    estoque = Input.questionFloat("", { defaultInput: estoque });

                    // Atualização do peso
                    console.log(`\nPeso: ${peso}`);
                    console.log("Digite o novo peso do livro: ");
                    console.log("Pressione o ENTER para manter o valor atual");
                    peso = Input.questionFloat("", { defaultInput: peso });

                    livros.atualizar(new LivroFisico(id, titulo, autor, editora, anoPublicacao, tipo, preco, estoque, peso));
                    break;

                }case 2:{ // Livro Digital
                    
                    let tamanhoMB: number = (livro as LivroDigital).tamanhoMB;
                    let formato: string = (livro as LivroDigital).formato;

                    // Atualização do tamanho do arquivo
                    console.log(`\nTamanho atual do arquivo: ${tamanhoMB}MB`);
                    console.log("Digite o novo tamanho do arquivo: ");
                    console.log("Pressione o ENTER para manter o valor atual");
                    tamanhoMB = Input.questionInt("", { defaultInput: tamanhoMB });

                    // Atualização do formato do arquivo
                    console.log(`\nFormato atual do arquivo: ${formato}`);
                    console.log("Digite o novo formato do arquivo: ");
                    console.log("Pressione o ENTER para manter o valor atual");
                    formato = Input.question("", { defaultInput: formato });
                    livros.atualizar(new LivroDigital(id, titulo, autor, editora, anoPublicacao, tipo, preco, tamanhoMB, formato));
                    break;
                }
        }        

    }
    else{
        console.log(Colors.fg.matrixGreenStrong,`A livro número ${id} não existe!`, Colors.reset);
    }
    

}

//Opção 5: Deletar livro
//Implemetada por completo na classe LivroController

/* Função com os dados da pessoa desenvolvedora */
function sobre(): void {
  console.log(
    Colors.fg.matrixGreenStrong,
    "\n*****************************************************",
  );
  console.log("\nProjeto Desenvolvido por: ");
  console.log("Matheus Moura Bastos - matheusm.bastos@hotmail.com");
  console.log("github.com/bastosmatheusm");
  console.log(
    "\n*****************************************************",
    Colors.reset,
  );
}

/* Função de pausa entre as opções do menu */
function keyPress(): void {
  console.log(Colors.reset, "\nPressione enter para continuar...");
  Input.prompt();
}

function criarLivrosTeste(): void{
   
    // Instâncias da Classe LivroFisico
    livros.cadastrar(new LivroFisico(livros.gerarId(), "Memórias Póstumas de Brás Cubas", "Machado de Assis", "Tipografia Nacional", 1881, 1, 47.23, 10, 0.3));
    livros.cadastrar(new LivroFisico(livros.gerarId(), "Dom Casmurro", "Machado de Assis", "Editora Garnier", 1899, 1, 39.90, 8, 0.28));
    livros.cadastrar(new LivroFisico(livros.gerarId(), "O Hobbit", "J. R. R. Tolkien", "HarperCollins", 1937, 1, 44.90, 12, 0.35));
 
    //Instâncias da Classe LivroDigital
    livros.cadastrar(new LivroDigital(livros.gerarId(), "A Sociedade do Anel", "J. R. R. Tolkien", "HarperCollins", 2022, 2, 37.90, 17, "ePUB"));
    livros.cadastrar(new LivroDigital(livros.gerarId(), "1984", "George Orwell", "Companhia das Letras", 2009, 2, 29.90, 5, "PDF"));
    livros.cadastrar(new LivroDigital(livros.gerarId(), "Clean Code", "Robert C. Martin", "Prentice Hall", 2008, 2, 54.90, 6, "ePUB"));
 
}

main();
