-- phpMyAdmin SQL Dump
-- version 5.2.3
-- https://www.phpmyadmin.net/
--
-- Host: 127.0.0.1
-- Tempo de geração: 02/12/2026 às 18:22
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
(8, 'Entrada Leste', NULL, 0.9868, 0.3315, 'entrada-leste-01.jpg', 1),
(9, 'Entrada Leste', NULL, 0.9309, 0.3315, 'entrada-leste-02.jpg', 1),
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
(32, 'Colab', NULL, 0.375, 0.6196, 'colab.jpg', 1),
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

--
-- Despejando dados para a tabela `partida`
--

INSERT INTO `partida` (`id`, `usuario_id`, `pontuacao_total`, `status`, `iniciada_em`, `finalizada_em`) VALUES
(1, 1, 4919, 'finalizada', '2026-12-02 07:42:31', '2026-12-02 07:43:51'),
(2, 1, 1926, 'em_andamento', '2026-12-02 08:06:09', NULL),
(3, 1, 5000, 'finalizada', '2026-12-02 08:08:32', '2026-12-02 08:20:40'),
(4, 1, 4304, 'finalizada', '2026-12-02 08:25:04', '2026-12-02 08:27:21'),
(5, 1, 810, 'em_andamento', '2026-12-02 08:55:00', NULL),
(6, 1, 824, 'em_andamento', '2026-12-02 08:56:29', NULL),
(7, 1, 1772, 'em_andamento', '2026-12-02 08:58:54', NULL),
(8, 1, 1564, 'em_andamento', '2026-12-02 09:01:53', NULL),
(9, 1, 0, 'em_andamento', '2026-12-02 09:13:00', NULL),
(10, 1, 0, 'em_andamento', '2026-12-02 09:20:17', NULL),
(11, 1, 5000, 'finalizada', '2026-12-02 09:20:47', '2026-12-02 09:21:33'),
(12, 1, 4797, 'finalizada', '2026-12-02 14:16:04', '2026-12-02 14:17:27');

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
(12, 3, 2, 5, '[1,7,4,8,0,2,3,6,5]', 30, '2026-12-02 08:20:27', '2026-12-02 08:20:40', 0.5816944013187652, 0.6161972685786878, 9.37, 1000),
(13, 4, 2, 1, '[0,4,7,8,2,5,6,1,3]', 30, '2026-12-02 08:25:04', '2026-12-02 08:25:32', 0.5500082906887586, 0.6432378654991837, 4.14, 1000),
(14, 4, 1, 2, '[5,6,8,4,3,2,7,1,0]', 30, '2026-12-02 08:25:41', '2026-12-02 08:26:07', 0.7111771496957063, 0.7259653169776339, 62.72, 563),
(15, 4, 5, 3, '[5,6,3,8,2,1,7,0,4]', 30, '2026-12-02 08:26:24', '2026-12-02 08:26:40', 0.41856960955687883, 0.05121954085652458, 8.87, 1000),
(16, 4, 4, 4, '[1,0,6,2,5,3,7,4,8]', 30, '2026-12-02 08:26:47', '2026-12-02 08:26:59', 0.626680854682355, 0.22960060810693284, 2.98, 1000),
(17, 4, 3, 5, '[3,8,7,6,4,0,2,1,5]', 30, '2026-12-02 08:27:03', '2026-12-02 08:27:21', 0.3450265379711842, 0.6380673997817805, 55.04, 741),
(18, 5, 5, 1, '[0,1,6,8,3,2,4,7,5]', 30, '2026-12-02 08:55:00', '2026-12-02 08:55:09', 0.24539473684210528, 0.07391304347826089, 41.58, 810),
(19, 6, 2, 1, '[8,1,7,2,0,3,4,5,6]', 30, '2026-12-02 08:56:29', '2026-12-02 08:56:39', 0.6403723839669259, 0.6292238032877966, 26.36, 824),
(20, 7, 2, 1, '[5,4,6,8,2,3,7,1,0]', 30, '2026-12-02 08:58:54', '2026-12-02 08:59:01', 0.6219866160705022, 0.634915803677251, 21.16, 753),
(21, 7, 5, 2, '[1,6,4,0,5,7,3,8,2]', 30, '2026-12-02 08:59:06', '2026-12-02 08:59:10', 0.16351597831287415, 0.0820924727213257, 65.24, 312),
(22, 7, 3, 3, '[0,8,6,4,2,1,3,5,7]', 30, '2026-12-02 08:59:18', '2026-12-02 08:59:24', 0.7925439523011556, 0.3714205711655483, 136.96, 74),
(23, 7, 4, 4, '[0,7,3,5,1,8,6,4,2]', 30, '2026-12-02 08:59:46', '2026-12-02 08:59:56', 0.6329398394981588, 0.4153364432508321, 29.85, 633),
(24, 8, 2, 1, '[3,6,7,1,2,4,8,0,5]', 30, '2026-12-02 09:01:53', '2026-12-02 09:01:58', 0.628245600886306, 0.3714205711655483, 49.01, 23),
(25, 8, 1, 2, '[4,1,3,2,5,6,7,0,8]', 30, '2026-12-02 09:02:03', '2026-12-02 09:02:10', 0.49490131578947366, 0.8069269240457511, 1.56, 1000),
(26, 8, 5, 3, '[0,6,4,1,2,5,8,7,3]', 30, '2026-12-02 09:02:14', '2026-12-02 09:02:24', 0.29769736842105265, 0.07604358641928743, 26.75, 541),
(27, 9, 1, 1, '[6,7,1,0,3,8,2,4,5]', 30, '2026-12-02 09:13:00', NULL, NULL, NULL, NULL, NULL),
(28, 10, 4, 1, '[5,3,4,2,1,8,0,7,6]', 30, '2026-12-02 09:20:17', NULL, NULL, NULL, NULL, NULL),
(29, 11, 1, 1, '[8,3,6,7,1,4,2,0,5]', 30, '2026-12-02 09:20:47', '2026-12-02 09:20:56', 0.5093248893860338, 0.805412718831882, 2.8, 1000),
(30, 11, 3, 2, '[1,6,2,4,8,0,3,7,5]', 30, '2026-12-02 09:20:58', '2026-12-02 09:21:03', 0.3090373752803124, 0.3197548393005085, 3.11, 1000),
(31, 11, 2, 3, '[0,2,8,1,5,6,3,4,7]', 30, '2026-12-02 09:21:05', '2026-12-02 09:21:11', 0.5531377830966604, 0.624582657304243, 1.41, 1000),
(32, 11, 4, 4, '[3,6,4,1,5,2,0,7,8]', 30, '2026-12-02 09:21:15', '2026-12-02 09:21:21', 0.6345045857021098, 0.23708966831644496, 1.56, 1000),
(33, 11, 5, 5, '[6,0,3,5,4,1,2,8,7]', 30, '2026-12-02 09:21:24', '2026-12-02 09:21:33', 0.38421221078533213, 0.052085740865634556, 1.89, 1000),
(34, 12, 33, 1, '[1,8,2,5,7,4,3,0,6]', 30, '2026-12-02 14:16:04', '2026-12-02 14:16:17', 0.46167763157894737, 0.43532633514277663, 1.57, 1000),
(35, 12, 25, 2, '[4,3,1,6,0,2,7,5,8]', 30, '2026-12-02 14:16:23', '2026-12-02 14:16:34', 0.416852269008996, 0.8252927813148722, 1.28, 1000),
(36, 12, 24, 3, '[7,4,5,6,1,0,2,3,8]', 30, '2026-12-02 14:16:39', '2026-12-02 14:16:50', 0.6577302631578947, 0.7597096419367264, 0.21, 1000),
(37, 12, 9, 4, '[2,3,4,5,7,6,1,8,0]', 30, '2026-12-02 14:16:54', '2026-12-02 14:17:07', 0.9853618421052631, 0.3331546557755919, 15.73, 797),
(38, 12, 5, 5, '[1,0,4,5,7,8,3,6,2]', 30, '2026-12-02 14:17:15', '2026-12-02 14:17:27', 0.3840460526315789, 0.048867625393623326, 1.52, 1000);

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

--
-- Despejando dados para a tabela `rodada_dica`
--

INSERT INTO `rodada_dica` (`rodada_id`, `numero`, `quadrado_revelado`, `penalidade`) VALUES
(14, 1, 5, 20);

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
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=35;

--
-- AUTO_INCREMENT de tabela `partida`
--
ALTER TABLE `partida`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=13;

--
-- AUTO_INCREMENT de tabela `rodada`
--
ALTER TABLE `rodada`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=39;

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
