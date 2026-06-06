const express = require("express");
const cors = require("cors");
const filmeRoutes = require("./routes/filmeRoutes");

const app = express();

// Permite que o frontend acesse a API
app.use(cors());
app.use(express.json());

// Prefixo das rotas
app.use("/v1/controle-filmes", filmeRoutes);

module.exports = app;