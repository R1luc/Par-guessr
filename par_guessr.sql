-- phpMyAdmin SQL Dump
-- version 5.2.3
-- https://www.phpmyadmin.net/
--
-- Host: 127.0.0.1
-- Tempo de geração: 02/12/2026 às 12:24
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
(4, 'Lateral do Neefa', NULL, 0.6316, 0.2446, 'lateral-do-neefa.jpg', 1),
(5, 'Lateral exterior do ginásio', NULL, 0.3882, 0.0435, 'lateral-exterior-ginasio.jpg', 1);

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

--
-- Despejando dados para a tabela `partida`
--

INSERT INTO `partida` (`id`, `usuario_id`, `pontuacao_total`, `status`, `iniciada_em`, `finalizada_em`) VALUES
(1, 1, 4919, 'finalizada', '2026-12-02 07:42:31', '2026-12-02 07:43:51'),
(2, 1, 1926, 'em_andamento', '2026-12-02 08:06:09', NULL),
(3, 1, 5000, 'finalizada', '2026-12-02 08:08:32', '2026-12-02 08:20:40');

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

--
-- Despejando dados para a tabela `rodada`
--

INSERT INTO `rodada` (`id`, `partida_id`, `local_id`, `numero`, `ordem_quadrados`, `tempo_limite_seg`, `iniciada_em`, `respondida_em`, `palpite_x`, `palpite_y`, `distancia_m`, `pontos`) VALUES
(1, 1, 1, 1, '[4,6,0,7,1,5,8,3,2]', 60, '2026-12-02 07:42:31', '2026-12-02 07:42:46', 0.5067821768046136, 0.7996444534506285, 2.64, 983),
(2, 1, 3, 2, '[1,7,4,0,3,6,8,5,2]', 60, '2026-12-02 07:42:53', '2026-12-02 07:43:11', 0.3126644736842105, 0.32499999999999996, 1.87, 988),
(3, 1, 5, 3, '[6,8,0,7,2,1,3,5,4]', 60, '2026-12-02 07:43:16', '2026-12-02 07:43:29', 0.3900210347064926, 0.023828944031557442, 3.48, 977),
(4, 1, 4, 4, '[8,0,1,3,7,2,4,5,6]', 60, '2026-12-02 07:43:33', '2026-12-02 07:43:41', 0.6313750932942078, 0.23994153954173902, 0.82, 995),
(5, 1, 2, 5, '[8,2,0,5,3,6,4,1,7]', 60, '2026-12-02 07:43:43', '2026-12-02 07:43:51', 0.5500082906887586, 0.6406526326404821, 3.69, 976),
(6, 2, 1, 1, '[0,4,2,3,8,6,5,1,7]', 60, '2026-12-02 08:06:09', '2026-12-02 08:06:25', 0.506837393488647, 0.8001654748820627, 2.6, 983),
(7, 2, 3, 2, '[6,1,0,2,5,4,3,7,8]', 60, '2026-12-02 08:06:37', '2026-12-02 08:06:50', 0.3068858492498799, 0.37243472355019436, 8.83, 943),
(8, 3, 5, 1, '[8,6,3,7,1,4,5,0,2]', 30, '2026-12-02 08:08:32', '2026-12-02 08:08:42', 0.3858849177593691, 0.049273259299810857, 1.21, 1000),
(9, 3, 4, 2, '[4,2,7,8,3,6,0,5,1]', 30, '2026-12-02 08:08:48', '2026-12-02 08:09:18', 0.6297697368421052, 0.26087554789510203, 2.89, 1000),
(10, 3, 3, 3, '[7,8,6,3,4,1,5,2,0]', 30, '2026-12-02 08:20:00', '2026-12-02 08:20:11', 0.30942856183130013, 0.3252931172600789, 2.8, 1000),
(11, 3, 1, 4, '[3,4,2,7,1,0,8,5,6]', 30, '2026-12-02 08:20:16', '2026-12-02 08:20:23', 0.484375, 0.8044044621026173, 4.61, 1000),
(12, 3, 2, 5, '[1,7,4,8,0,2,3,6,5]', 30, '2026-12-02 08:20:27', '2026-12-02 08:20:40', 0.5816944013187652, 0.6161972685786878, 9.37, 1000);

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
(1, 'Gabiru', 'gabriel@gmail.com', '$2a$10$XfLyJ80tc00adpguX5nFm.IHj6faAFQZQKgrvkA4hV1t6fxw8kIx2', '2026-12-02 10:42:22');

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
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=6;

--
-- AUTO_INCREMENT de tabela `partida`
--
ALTER TABLE `partida`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=4;

--
-- AUTO_INCREMENT de tabela `rodada`
--
ALTER TABLE `rodada`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=13;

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
