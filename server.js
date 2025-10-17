const express = require("express");
const app = express();
const PORT = 8081;

// Middleware para utilização de tipos de dados json
app.use(express.json()); // middleware para entender um json

async function validaNumeros(array) {
  try {
    if (!Array.isArray(array)) {
      throw new Error("Verifique se o array é válido, tente novamente!");
    }
    // Verifica se os caracteres digitados são números
    // const validosNum = array.filter(num => typeof num === "number");
    return array.filter((num) => typeof num === "number");
  } catch (error) {
    throw new Error(error);
  }
}

app.post("/soma/ignorar", async (req, res) => {
  try {
    const { valores } = req.body;
    const numeros = await validaNumeros(valores);
    let soma = numeros.reduce(
      (acumulador, valores) => (acumulador += valores),
      0
    );
    res.status(201).json({
      message: `Dados recebidos com sucesso no servidor.`,
      resultado: soma,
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
