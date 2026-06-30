function exibirEvento(ev) {
  console.log("Evento: " + ev.nome)

  if (ev.participantes.length > 0) {
    console.log("Local: " + ev.local)
  }

  console.log()

  const dia = String(ev.data.getUTCDate()).padStart(2, "0")
  const mes = String(ev.data.getUTCMonth() + 1).padStart(2, "0")
  const ano = ev.data.getUTCFullYear()
  console.log(dia + "/" + mes + "/" + ano)

  console.log()
  console.log("Participantes: " + ev.participantes.length)
  console.log()

  if (ev.participantes.length > 0) {
    console.log("Local cadastrado: " + ("local" in ev))
  } else {
    console.log("Nenhum participante cadastrado")
  }
}

exibirEvento({
  nome: "Semana da Tecnologia",
  local: "Auditório",
  data: new Date("2026-08-20"),
  participantes: ["Ana", "Carlos", "Marcos"]
})

console.log()

exibirEvento({
  nome: "Workshop Angular",
  local: "Laboratório 5",
  data: new Date("2026-09-10"),
  participantes: []
})