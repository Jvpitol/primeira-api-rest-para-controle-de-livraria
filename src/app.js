import express from "express"
import conectarDatabase from "./config/dbConnects.js";
import routes from "./routes/index.js";

const conexao = await conectarDatabase();

conexao.on("erro", (erro) => {
    console.error("Erro de conexão", erro);
});

conexao.once("open", () => {
    console.log("Conexão com banco realizada com sucesso");
})

const app = express();
routes (app);

export default app;


