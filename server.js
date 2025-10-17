const express = require("express");
const app = express();
const PORT = 8081;
const fs = require("fs");

// Middleware para utilização de tipos de dados json
app.use(express.json()); // middleware para entender um json

async function writeToFile(fileName, data) {
  try {
    let dados = [];
    console.log(fileName);
    
    if (fs.existsSync(fileName)) {
      dados = JSON.parse(fs.readFileSync(fileName,'utf-8'));
    }
    dados.push(data);
    fs.writeFileSync(fileName, JSON.stringify(dados, null, 2), "utf-8");
    console.log(`Wrote data to ${fileName}`);

    return 'Dados gravados com sucesso';
  } catch (error) {
    throw new Error(`Erro ao ler o arquivo JSON: ${error}`);
  }
}
async function validaUsuario(pNome, pEmail, pSenha) {
  try {

    if (!pNome || pNome.lenght < 3) {
      throw new Error(
        "Verifique se o nome tem pelo menos 3 caracteres e tente novamente!"
      );
    }
    if (!pEmail || !pEmail.includes("@"))
      throw new Error(
        "Verifique se o email foi digitado corretamente e tente novamente!"
      );
    // return array.filter((num) => typeof num === "number");
    if (!pSenha || pSenha.lenght <4)
      throw new Error(
        "Verifique se a senha contém pelo menos 4 caracteres e tente novamente!"
      );
  } catch (error) {
    throw new Error(error);
  }
}

app.post("/usuarios", async (req, res) => {
  try {
    const { nome, email, senha } = req.body;
    console.log(nome, email, senha);
    
    await validaUsuario(nome, email, senha);
    const result = await writeToFile("./usuarios.json", { nome, email, senha });
    res.status(201).json({
      message: result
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
