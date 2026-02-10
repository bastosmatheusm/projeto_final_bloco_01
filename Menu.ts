import { LivroDigital } from "./src/model/LivroDigital";
import { LivroFisico } from "./src/model/LivroFisico";
import { Colors } from "./src/util/Colors";
import { Input } from "./src/util/Input";

export function main() {
  let opcao: number;

    //***** Testes das Classes LivroFísico e LivroDigital *****

    console.log(Colors.fg.matrixGreenStrong,`\nTestes - Classe Livro Físico`, Colors.reset);
    const lf1 = new LivroFisico(1,"Memórias Póstumas de Brás Cubas", "Machado de Assis", "Tipografia Nacional", 1881, 1, 47.23, 10, 0.3);
    lf1.visualizar();

    console.log("\nTestes - Classe Digital");
    const ld1 = new LivroDigital(2, "A Sociedade do Anel", "J. R. R. Tolkien", "HarperCollins", 2022, 2, 37.90, 17, "ePUB");
    ld1.visualizar();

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
        console.log(
          Colors.fg.whitestrong,
          "\n\nCadastrar livro\n\n",
          Colors.reset,
        );

        keyPress();
        break;
      case 2:
        console.log(
          Colors.fg.whitestrong,
          "\n\nListar livros\n\n",
          Colors.reset,
        );

        keyPress();
        break;
      case 3:
        console.log(
          Colors.fg.whitestrong,
          "\n\nBuscar livro por ID\n\n",
          Colors.reset,
        );

        keyPress();
        break;
      case 4:
        console.log(
          Colors.fg.whitestrong,
          "\n\nAtualizar livro\n\n",
          Colors.reset,
        );

        keyPress();
        break;
      case 5:
        console.log(
          Colors.fg.whitestrong,
          "\n\nDeletar livro\n\n",
          Colors.reset,
        );

        keyPress();
        break;
      default:
        console.log(Colors.fg.whitestrong, "\nOpção Inválida!\n", Colors.reset);

        keyPress();
    }
  }
}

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

main();
