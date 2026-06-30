function calcularTotal(gastos) {
  let total = 0

  for (let item of gastos) {
    const num = parseFloat(item)
    if (isNaN(num)) continue
    total += num
  }

  return total
}

function processar(gastos) {
  const total = calcularTotal(gastos)
  const totalFmt = Number.isInteger(total) ? total : total.toFixed(2)

  console.log("Total: R$ " + totalFmt)
  console.log()

  if (total > 2000) {
    console.log("Limite ultrapassado")
  } else {
    console.log("Gastos dentro do limite")
  }
}

processar(["500", "350.50", "1000"])
console.log()
processar(["800", "900", "700"])