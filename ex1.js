function exibirProduto(produto) {
  produto.preco = parseFloat(produto.preco)

  if (isNaN(produto.preco)) {
    console.log("Preço inválido")
    return
  }

  const preco = Number.isInteger(produto.preco) ? produto.preco : produto.preco.toFixed(2)

  console.log("Produto: " + produto.nome)
  console.log("Categoria: " + produto.categoria)
  console.log("Preço: R$ " + preco)
  console.log()

  if (produto.estoque < 10) {
    console.log("Estoque baixo")
  } else {
    console.log("Estoque adequado")
  }

  console.log()
  console.log(JSON.stringify(Object.keys(produto)))
  console.log()

  for (let chave of Object.keys(produto)) {
    console.log(chave + ": " + typeof produto[chave])
  }
}

exibirProduto({ nome: "Monitor", categoria: "Informática", preco: "899.90", estoque: 5 })
console.log()
exibirProduto({ nome: "Cadeira", categoria: "Escritório", preco: "450", estoque: 30 })