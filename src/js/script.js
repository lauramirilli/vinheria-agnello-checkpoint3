function validarTexto(mensagem) {
  let valor = prompt(mensagem);

  while (valor === null || valor.trim() === "") {
    alert("Entrada inválida. Digite um valor válido.");
    valor = prompt(mensagem);
  }

  return valor.trim();
}

function validarNumero(mensagem) {
  let valor = Number(prompt(mensagem));

  while (isNaN(valor) || valor < 0) {
    alert("Entrada inválida. Digite um número válido.");
    valor = Number(prompt(mensagem));
  }

  return valor;
}


let vinhos = []

function adicionarVinhos() {

    let continuar = "sim";

    while (continuar.toLowerCase() === "sim" || continuar.toLowerCase() === "s") {

        let nome = validarTexto("Digite o nome do vinho:");
        let tipo = validarTexto("Digite o tipo do vinho:");
        let safra = validarNumero("Digite o ano da safra:");
        let quantidade = validarNumero("Digite a quantidade em estoque:");

        vinhos.push(
            {
                nome: nome,
                tipo: tipo,
                safra: safra,
                estoque: quantidade
            }
        );
        continuar = prompt("Deseja cadastrar mais um vinho?")

        while (continuar === null ||
        (
        continuar.toLowerCase() !== "sim" &&
        continuar.toLowerCase() !== "s" &&
        continuar.toLowerCase() !== "não" &&
        continuar.toLowerCase() !== "nao" &&
        continuar.toLowerCase() !== "n"
        )
        ) {
        alert("Resposta inválida. Digite sim ou não.");
        continuar = prompt("Deseja cadastrar outro vinho? Digite sim ou não:");
        }
    }

    alert("Veja todas as informações no console!")
}

function listarVinhos() {
    console.log("--- VINHOS CADASTRADOS ---")
    vinhos.forEach((vinho) => {
        console.log(`Nome: ${vinho.nome}`)
        console.log(`Tipo: ${vinho.tipo}`)
        console.log(`Safra: ${vinho.safra}`)
        console.log(`Estoque: ${vinho.estoque}`)
        console.log("\n")
    })
}

function estoqueBaixo() {
   const baixoEstoque = vinhos.filter((vinho) => {
        return vinho.estoque <= 5
    });

    console.log("--- VINHOS COM ESTOQUE BAIXO ---")
    for (i = 0; i < baixoEstoque.length; i++){
        console.log(`${baixoEstoque[i].nome} | Estoque: ${baixoEstoque[i].estoque}`)
    }

    //console.log(`Vinhos com estoque baixo: ${vinhoBaixoEstoque}`);
}

function estoqueTotal() {
    console.log("\n")
    console.log("--- ESTOQUE TOTAL ---")
    return vinhos.reduce((acumulador, atual) => {
        return acumulador + atual.estoque;
    }, 0);
}

function nomesVinhos() {
    console.log("\n")

    const vinhosCaixaAlta = vinhos.map((vinho) => {
        return vinho.nome.toUpperCase()
    });

    console.log("--- NOMES EM CAIXA ALTA ---")
    vinhosCaixaAlta.forEach((vinho) => {
        console.log(`${vinho}`)
    })
}

adicionarVinhos();
listarVinhos();
estoqueBaixo();
console.log(estoqueTotal());
nomesVinhos();