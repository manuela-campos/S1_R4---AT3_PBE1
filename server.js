const express = require("express");
const app = express();
const PORT = 8081;

// Middleware para utilização de tipos de dados json
app.use(express.json()); // middleware para entender um json

async function validaNumeros(pNotas, pNome) {
  try {
    if (pNome === undefined || !isNaN(pNome)) {
      throw new Error("Os valores digitados são invalidos, tente novamente!");
    }
    pNotas.forEach((nota) => {
      if (Number(isNaN(nota))) {
        throw new Error("Os valores digitados são invalidos, tente novamente!");
      }
    });
  } catch (error) {
    throw new Error(error);
  }
}

app.post("/media", async (req, res) => {
  try {
    const { nome, notas } = req.body;

    // Realizar um loop na lista de notas de um aluno
    // For Each: método chama uma função para cada elemento em uma matriz.
    await validaNumeros(notas, nome);
    let soma = 0;
    notas.forEach(async (nota) => {
      soma += nota;
    });

    const media = soma / notas.length;
    const classificacao = media > 6 ? `${nome} está aprovado(a)` : ` está reprovado(a)`;

    // console.log(classificacao);
    res.status(201).json({
      message: `Dados recebidos com sucesso no servidor.`,
      situacao: classificacao,
    }); // retornar mensagem no post
  } catch (error) {
    console.error(error);
    res.status(500).json({
      message: `Ocorreu um erro ao processar a solicitação!.`,
      errorMessage: error.message,
    });
  }
});

app.listen(PORT, () => {
  console.log(`Servidor respondendo em: https://localhost:${PORT}`);
});
