function processar(disciplinas) {
  let quebrou = false

  for (let i = 0; i < disciplinas.length; i++) {
    if (disciplinas[i] === "") continue

    console.log(disciplinas[i])

    if (disciplinas[i] === "TCC") {
      console.log()
      console.log("Laço interrompido")
      quebrou = true
      break
    }
  }

  if (!quebrou) {
    console.log()
    console.log("Total: " + disciplinas.length)
    console.log()

    if (disciplinas.includes("JavaScript")) {
      console.log("Aluno cursa JavaScript")
    } else {
      console.log("Aluno não cursa JavaScript")
    }
  }

  disciplinas.push("Engenharia de Software")
}

processar(["HTML", "CSS", "JavaScript"])
console.log()
processar(["Banco de Dados", "", "TCC", "Redes"])