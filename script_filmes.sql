-- ============================================================
-- Script SQL - UniFECAF Flix
-- Criação da tabela e inserção dos dados de filmes
-- ============================================================

CREATE DATABASE IF NOT EXISTS unifecaf_flix;
USE unifecaf_flix;

-- Criação da tabela Filme
CREATE TABLE IF NOT EXISTS `Filme` (
  `id`        INT          NOT NULL AUTO_INCREMENT,
  `titulo`    VARCHAR(191) NOT NULL,
  `descricao` VARCHAR(191) NULL,
  `createdAt` DATETIME(3)  NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- Inserção dos filmes
INSERT INTO `Filme` (`titulo`, `descricao`) VALUES
  ('A Origem',          'Um ladrão especializado em roubar segredos do subconsciente durante o estado de sonho é contratado para realizar a tarefa inversa: plantar uma ideia na mente de um CEO.'),
  ('Interestelar',      'Um grupo de astronautas viaja por um buraco de minhoca em busca de um novo lar para a humanidade, enquanto o tempo passa de forma diferente em cada planeta visitado.'),
  ('O Poderoso Chefão', 'A saga da família Corleone, uma das mais poderosas famílias da máfia americana, e a transição do poder para o filho mais novo, Michael Corleone.'),
  ('Parasita',          'Uma família pobre se infiltra na vida de uma família rica de Seul, gerando uma série de eventos imprevisíveis e perturbadores sobre desigualdade social.'),
  ('Matrix',            'Um hacker descobre que a realidade em que vive é uma simulação criada por máquinas e se junta a um grupo de rebeldes para lutar contra o sistema.'),
  ('Clube da Luta',     'Um homem insatisfeito com sua vida monótona forma um clube de luta clandestino com um carismático vendedor de sabão, o que leva a consequências cada vez mais extremas.'),
  ('Forrest Gump',      'A história de um homem simples do Alabama que, sem querer, acaba participando de alguns dos eventos mais marcantes da história americana do século XX.'),
  ('O Senhor dos Anéis: A Sociedade do Anel', 'O hobbit Frodo Bolseiro herda um anel mágico e parte em uma jornada épica para destruí-lo antes que o Senhor das Trevas o recupere.'),
  ('Vingadores: Ultimato', 'Após Thanos eliminar metade de todos os seres vivos, os Vingadores sobreviventes se reúnem para reverter seus atos em uma batalha final pelo destino do universo.'),
  ('Coringa',           'A origem do vilão mais famoso dos quadrinhos: Arthur Fleck, um comediante fracassado que, após uma série de tragédias, se transforma no caótico Coringa.');
