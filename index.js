function calcularRankeadas(vitorias, derrotas) {
  if (!Number.isSafeInteger(vitorias) || !Number.isSafeInteger(derrotas) ||
      vitorias < 0 || derrotas < 0) {
    throw new Error("Vitórias e derrotas devem ser números inteiros não negativos.");
  }

  const saldoVitorias = vitorias - derrotas;
  let nivel;

  if (vitorias <= 10) {
    nivel = "Ferro";
  } else if (vitorias <= 20) {
    nivel = "Bronze";
  } else if (vitorias <= 50) {
    nivel = "Prata";
  } else if (vitorias <= 80) {
    nivel = "Ouro";
  } else if (vitorias <= 90) {
    nivel = "Diamante";
  } else if (vitorias <= 100) {
    nivel = "Lendário";
  } else {
    nivel = "Imortal";
  }

  return { saldoVitorias, nivel };
}

if (require.main === module) {
  const jogadores = [
    { vitorias: 8, derrotas: 3 },
    { vitorias: 15, derrotas: 5 },
    { vitorias: 35, derrotas: 10 },
    { vitorias: 65, derrotas: 20 },
    { vitorias: 85, derrotas: 15 },
    { vitorias: 95, derrotas: 25 },
    { vitorias: 110, derrotas: 30 }
  ];

  for (const jogador of jogadores) {
    const resultado = calcularRankeadas(jogador.vitorias, jogador.derrotas);
    const { saldoVitorias, nivel } = resultado;
    console.log(`O Herói tem de saldo de ${saldoVitorias} está no nível de ${nivel}`);
  }
}

module.exports = { calcularRankeadas };
