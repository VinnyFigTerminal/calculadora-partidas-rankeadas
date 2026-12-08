# Calculadora de partidas ranqueadas

Projeto em JavaScript que calcula o saldo de partidas e identifica o nível de um jogador a partir da quantidade de vitórias.

## Como executar

Com o Node.js instalado, execute no terminal:

```bash
node index.js
```

O programa percorre uma lista com sete jogadores de exemplo e exibe uma mensagem para cada um. Para experimentar outros resultados, altere as vitórias e derrotas na lista `jogadores` em `index.js`.

## Regras

O saldo é calculado por **vitórias - derrotas**. O nível é definido pelo total de **vitórias**, conforme o enunciado.

| Vitórias | Nível |
| --- | --- |
| 0 a 10 | Ferro |
| 11 a 20 | Bronze |
| 21 a 50 | Prata |
| 51 a 80 | Ouro |
| 81 a 90 | Diamante |
| 91 a 100 | Lendário |
| 101 ou mais | Imortal |

O enunciado não define um nível para exatamente 10 vitórias. Neste projeto, esse valor foi incluído em Ferro para manter todas as faixas cobertas.

Vitórias e derrotas devem ser números inteiros não negativos. O saldo pode ser negativo quando as derrotas superam as vitórias.

## Função e retorno

`calcularRankeadas(vitorias, derrotas)` recebe os dois valores e retorna um objeto com `saldoVitorias` e `nivel`. O retorno é armazenado na variável `resultado`.

Para 65 vitórias e 20 derrotas:

```text
O Herói tem de saldo de 45 está no nível de Ouro
```

## Conceitos utilizados

- Variáveis para armazenar jogadores, saldo, nível e resultado.
- Operadores de subtração, comparação e lógica.
- Laço `for...of` para percorrer os jogadores.
- Estruturas `if / else if / else` para definir o nível.
- Função com parâmetros e retorno para realizar o cálculo.

Não é necessário instalar dependências.
