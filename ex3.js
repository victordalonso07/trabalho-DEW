function exibirLivro(titulo, autor) {
  return `"${titulo}" - ${autor}`
}

function processar(autoresStr, busca) {
  const lista = autoresStr.split(",")

  for (let autor of lista) {
    console.log(autor)
  }

  console.log()

  if (lista.includes(busca)) {
    console.log("Autor encontrado")
  } else {
    console.log("Autor não encontrado")
  }

  console.log()
  console.log(exibirLivro("Dom Casmurro", lista[0]))
  console.log()
  console.log(lista.join(", "))
}

processar("Machado de Assis,Clarice Lispector,Monteiro Lobato", "Clarice Lispector")
console.log()
processar("J. K. Rowling,J. R. R. Tolkien", "Clarice Lispector")