const prisma = require("../prisma/client");

async function criarFilme(data) {
  return prisma.filme.create({ data });
}

async function listarFilmes() {
  return prisma.filme.findMany({
    orderBy: { id: "asc" }
  });
}

async function buscarFilme(id) {
  return prisma.filme.findUnique({
    where: { id }
  });
}

async function deletarFilme(id) {
  return prisma.filme.delete({
    where: { id }
  });
}

// Filtra por título ou sinopse (contém o termo buscado)
async function filtrarFilmes(nome) {
  return prisma.filme.findMany({
    where: {
      OR: [
        { titulo: { contains: nome } },
        { descricao: { contains: nome } }
      ]
    },
    orderBy: { titulo: "asc" }
  });
}

module.exports = {
  criarFilme,
  listarFilmes,
  buscarFilme,
  deletarFilme,
  filtrarFilmes
};