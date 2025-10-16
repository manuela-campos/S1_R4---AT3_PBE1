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
    const valoresTodos = array.every(num => typeof num === "number");
    if (!valoresTodos){
      throw new Error("Todos os caracteres digitados devem ser números");
    }
  } catch (error) {
    throw new Error(error);
  }
}

app.post("/soma", async (req, res) => {
   try {
    const {valores} = req.body;
    await validaNumeros(valores);
    let soma = valores.reduce((acumulador, valores) => acumulador += valores
    , 0)
    res
      .status(201)
      .json({ message: `Dados recebidos com sucesso no servidor.`, resultado: soma }); // retornar mensagem no post
  } catch (error) {
    console.error(error);
    res
      .status(500)
      .json({
        message: `Ocorreu um erro ao processar a solicitação!.`,
        errorMessage: error.message,
      });
  }
});


app.listen(PORT, () => {
  console.log(`Servidor respondendo em: https://localhost:${PORT}`);
});
