-- phpMyAdmin SQL Dump
-- version 5.2.3
-- https://www.phpmyadmin.net/
--
-- Host: 127.0.0.1
-- Tempo de geração: 07/12/2026 às 06:51
-- Versão do servidor: 10.11.19-MariaDB
-- Versão do PHP: 8.5.13

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Banco de dados: `par_guessr`
--

-- --------------------------------------------------------

--
-- Estrutura para tabela `local`
--

CREATE TABLE `local` (
  `id` int(11) NOT NULL,
  `nome` varchar(100) NOT NULL,
  `descricao` text DEFAULT NULL,
  `pos_x` double NOT NULL,
  `pos_y` double NOT NULL,
  `imagem_url` varchar(255) NOT NULL,
  `ativo` tinyint(1) NOT NULL DEFAULT 1
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Despejando dados para a tabela `local`
--

INSERT INTO `local` (`id`, `nome`, `descricao`, `pos_x`, `pos_y`, `imagem_url`, `ativo`) VALUES
(1, 'Apoio Acadêmico', NULL, 0.5, 0.8098, 'apoio-academico.jpg', 1),
(2, 'Beco das Amoras', NULL, 0.5493, 0.6196, 'beco-das-amoras.jpg', 1),
(3, 'Campo de Futebol', NULL, 0.3191, 0.3261, 'campo-de-futebol.jpg', 1),
(4, 'Lateral do Neefa', NULL, 0.6316, 0.2446, 'neefa-01.jpg', 1),
(5, 'Lateral exterior do ginásio', NULL, 0.3882, 0.0435, 'lateral-exterior-ginasio.jpg', 1),
(6, 'Neefa', NULL, 0.6316, 0.2446, 'neefa-01.jpg', 1),
(7, 'Neefa', NULL, 0.6513, 0.087, 'neefa-02.jpg', 1),
(8, 'Entrada Leste', NULL, 0.9408, 0.3315, 'entrada-leste-01.jpg', 1),
(9, 'Entrada Leste', NULL, 0.9868, 0.3315, 'entrada-leste-02.jpg', 1),
(10, 'Entrada Leste', NULL, 0.9605, 0.3207, 'entrada-leste-03.jpg', 1),
(11, 'Entrada Norte', NULL, 0.7829, 0.0217, 'entrada-norte-01.jpg', 1),
(12, 'Memorial Paulo Freire', NULL, 0.8947, 0.2283, 'memorial-paulo-freire.jpg', 1),
(13, 'Setor de Saúde', NULL, 0.7072, 0.2446, 'setor-saude-01.jpg', 1),
(14, 'Piscina', NULL, 0.5658, 0.125, 'piscina-01.jpg', 1),
(15, 'Estrutura desativada', NULL, 0.5493, 0.0543, 'estrutura-desativada.jpg', 1),
(16, 'Fundos do Centro de Vivência', NULL, 0.3717, 0.3913, 'fundos-centro-vivencia.jpg', 1),
(17, 'Torre', NULL, 0.7138, 0.9293, 'torre.jpg', 1),
(18, 'Estacionamento', NULL, 0.8355, 0.9348, 'estacionamento-01.jpg', 1),
(19, 'Prédio principal', NULL, 0.8224, 0.7826, 'predio-principal-01.jpg', 1),
(20, 'Recepção', NULL, 0.75, 0.7826, 'recepcao-01.jpg', 1),
(21, 'Recepção', NULL, 0.7204, 0.7935, 'recepcao-02.jpg', 1),
(22, 'Área do xadrez', NULL, 0.625, 0.8043, 'xadrez-01.jpg', 1),
(23, 'Área do xadrez', NULL, 0.5559, 0.7239, 'xadrez-02.jpg', 1),
(24, 'Biblioteca', NULL, 0.6579, 0.7609, 'biblioteca-01.jpg', 1),
(25, 'Setor de salas de aula', NULL, 0.4145, 0.8315, 'setor-sala-aula-01.jpg', 1),
(26, 'Setor de salas de aula', NULL, 0.3882, 0.6957, 'setor-sala-aula-02.jpg', 1),
(27, 'Laboratório de Eletrônica', NULL, 0.3783, 0.7174, 'lab-eletronica.jpg', 1),
(28, 'Laboratório de Física', NULL, 0.5039, 0.7391, 'lab-fisica.jpg', 1),
(29, 'Laboratório de Ensino Híbrido', NULL, 0.5164, 0.5652, 'lab-ensino-hibrido.jpg', 1),
(30, 'Anexo', NULL, 0.4704, 0.5815, 'anexo-01.jpg', 1),
(31, 'Anexo', NULL, 0.4605, 0.4565, 'anexo-02.jpg', 1),
(32, 'Colab', NULL, 0.375, 0.5978, 'colab.jpg', 1),
(33, 'NOCS Lab', NULL, 0.4671, 0.4348, 'nocs-lab-01.jpg', 1),
(34, 'Sala CVT', NULL, 0.4408, 0.4348, 'sala-cvt.jpg', 1);

-- --------------------------------------------------------

--
-- Estrutura para tabela `partida`
--

CREATE TABLE `partida` (
  `id` int(11) NOT NULL,
  `usuario_id` int(11) NOT NULL,
  `pontuacao_total` int(11) NOT NULL DEFAULT 0,
  `status` varchar(20) NOT NULL DEFAULT 'em_andamento',
  `iniciada_em` datetime NOT NULL DEFAULT current_timestamp(),
  `finalizada_em` datetime DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- Estrutura para tabela `rodada`
--

CREATE TABLE `rodada` (
  `id` int(11) NOT NULL,
  `partida_id` int(11) NOT NULL,
  `local_id` int(11) NOT NULL,
  `numero` int(11) NOT NULL,
  `ordem_quadrados` longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_bin NOT NULL CHECK (json_valid(`ordem_quadrados`)),
  `tempo_limite_seg` int(11) NOT NULL,
  `iniciada_em` datetime NOT NULL DEFAULT current_timestamp(),
  `respondida_em` datetime DEFAULT NULL,
  `palpite_x` double DEFAULT NULL,
  `palpite_y` double DEFAULT NULL,
  `distancia_m` double DEFAULT NULL,
  `pontos` int(11) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- Estrutura para tabela `rodada_dica`
--

CREATE TABLE `rodada_dica` (
  `rodada_id` int(11) NOT NULL,
  `numero` int(11) NOT NULL,
  `quadrado_revelado` int(11) NOT NULL,
  `penalidade` int(11) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- Estrutura para tabela `usuario`
--

CREATE TABLE `usuario` (
  `id` int(11) NOT NULL,
  `nome` varchar(100) NOT NULL,
  `email` varchar(150) NOT NULL,
  `senha_hash` varchar(255) NOT NULL,
  `criado_em` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Despejando dados para a tabela `usuario`
--

INSERT INTO `usuario` (`id`, `nome`, `email`, `senha_hash`, `criado_em`) VALUES
(1, 'Gabriel', 'gabriel@gmail.com', '$2a$10$XfLyJ80tc00adpguX5nFm.IHj6faAFQZQKgrvkA4hV1t6fxw8kIx2', '2026-12-02 10:42:22');

--
-- Índices para tabelas despejadas
--

--
-- Índices de tabela `local`
--
ALTER TABLE `local`
  ADD PRIMARY KEY (`id`);

--
-- Índices de tabela `partida`
--
ALTER TABLE `partida`
  ADD PRIMARY KEY (`id`),
  ADD KEY `usuario_id` (`usuario_id`);

--
-- Índices de tabela `rodada`
--
ALTER TABLE `rodada`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `partida_id` (`partida_id`,`numero`),
  ADD KEY `local_id` (`local_id`);

--
-- Índices de tabela `rodada_dica`
--
ALTER TABLE `rodada_dica`
  ADD PRIMARY KEY (`rodada_id`,`numero`);

--
-- Índices de tabela `usuario`
--
ALTER TABLE `usuario`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `email` (`email`);

--
-- AUTO_INCREMENT para tabelas despejadas
--

--
-- AUTO_INCREMENT de tabela `local`
--
ALTER TABLE `local`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=35;

--
-- AUTO_INCREMENT de tabela `partida`
--
ALTER TABLE `partida`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=26;

--
-- AUTO_INCREMENT de tabela `rodada`
--
ALTER TABLE `rodada`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=93;

--
-- AUTO_INCREMENT de tabela `usuario`
--
ALTER TABLE `usuario`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=2;

--
-- Restrições para tabelas despejadas
--

--
-- Restrições para tabelas `partida`
--
ALTER TABLE `partida`
  ADD CONSTRAINT `partida_ibfk_1` FOREIGN KEY (`usuario_id`) REFERENCES `usuario` (`id`);

--
-- Restrições para tabelas `rodada`
--
ALTER TABLE `rodada`
  ADD CONSTRAINT `rodada_ibfk_1` FOREIGN KEY (`partida_id`) REFERENCES `partida` (`id`),
  ADD CONSTRAINT `rodada_ibfk_2` FOREIGN KEY (`local_id`) REFERENCES `local` (`id`);

--
-- Restrições para tabelas `rodada_dica`
--
ALTER TABLE `rodada_dica`
  ADD CONSTRAINT `rodada_dica_ibfk_1` FOREIGN KEY (`rodada_id`) REFERENCES `rodada` (`id`);
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
