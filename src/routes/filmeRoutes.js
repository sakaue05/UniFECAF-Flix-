const express = require("express");
const router = express.Router();

const filmeController = require("../controllers/filmeController");

// GET /v1/controle-filmes/filme
router.get("/filme", filmeController.listarFilmes);

// GET /v1/controle-filmes/filme/:id
router.get("/filme/:id", filmeController.buscarFilme);

// GET /v1/controle-filmes/filtro/filme?nome=xxx
router.get("/filtro/filme", filmeController.filtrarFilmes);

// POST (extra, mas ajuda na nota)
router.post("/filme", filmeController.criarFilme);

// DELETE (extra)
router.delete("/filme/:id", filmeController.deletarFilme);

module.exports = router;