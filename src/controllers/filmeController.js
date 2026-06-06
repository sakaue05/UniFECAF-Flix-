const filmeService = require("../services/filmeService");

// CREATE
async function criarFilme(req, res) {
  try {
    const filme = await filmeService.criarFilme(req.body);
    return res.status(201).json(filme);
  } catch (error) {
    console.error("Erro ao criar filme:", error);
    return res.status(500).json({ message: "Erro interno ao criar filme." });
  }
}

// GET ALL — Lista todos os filmes
async function listarFilmes(req, res) {
  try {
    const filmes = await filmeService.listarFilmes();
    return res.status(200).json(filmes);
  } catch (error) {
    console.error("Erro ao listar filmes:", error);
    return res.status(500).json({ message: "Erro interno ao listar filmes." });
  }
}

// GET BY ID — Busca um filme pelo ID
async function buscarFilme(req, res) {
  try {
    const id = Number(req.params.id);

    // Valida se o ID é um número válido
    if (isNaN(id)) {
      return res.status(400).json({ message: "ID inválido. Informe um número inteiro." });
    }

    const filme = await filmeService.buscarFilme(id);

    if (!filme) {
      return res.status(404).json({ message: "Filme não encontrado." });
    }

    return res.status(200).json(filme);
  } catch (error) {
    console.error("Erro ao buscar filme:", error);
    return res.status(500).json({ message: "Erro interno ao buscar filme." });
  }
}

// DELETE
async function deletarFilme(req, res) {
  try {
    const id = Number(req.params.id);

    if (isNaN(id)) {
      return res.status(400).json({ message: "ID inválido. Informe um número inteiro." });
    }

    await filmeService.deletarFilme(id);
    return res.status(200).json({ message: "Filme deletado com sucesso." });
  } catch (error) {
    console.error("Erro ao deletar filme:", error);
    return res.status(500).json({ message: "Erro interno ao deletar filme." });
  }
}

// FILTER — Filtra filmes por nome ou parte do nome/sinopse
async function filtrarFilmes(req, res) {
  try {
    const { nome } = req.query;

    // Valida se o parâmetro foi informado
    if (!nome || nome.trim() === "") {
      return res.status(400).json({ message: "Parâmetro 'nome' é obrigatório para o filtro." });
    }

    const filmes = await filmeService.filtrarFilmes(nome.trim());

    if (filmes.length === 0) {
      return res.status(404).json({ message: "Nenhum filme encontrado com esse termo." });
    }

    return res.status(200).json(filmes);
  } catch (error) {
    console.error("Erro ao filtrar filmes:", error);
    return res.status(500).json({ message: "Erro interno ao filtrar filmes." });
  }
}

module.exports = {
  criarFilme,
  listarFilmes,
  buscarFilme,
  deletarFilme,
  filtrarFilmes
};