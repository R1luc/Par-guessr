const express = require('express');
const { pool } = require('../db');
const { autenticar } = require('../middlewares/auth');
const { asyncHandler } = require('../utils/erros');

const router = express.Router();
router.use(autenticar);

// GET /ranking?limite=10 -> melhor pontuação de cada jogador
router.get('/', asyncHandler(async (req, res) => {
  const limite = Math.min(Math.max(parseInt(req.query.limite, 10) || 10, 1), 100);
  const busca = typeof req.query.busca === 'string' ? req.query.busca.trim() : '';
  const [linhas] = await pool.query(
    `SELECT classificacao.posicao, classificacao.usuarioId, classificacao.nome,
            classificacao.melhorPartidaId, classificacao.melhorPontuacao
     FROM (
       SELECT DENSE_RANK() OVER (
                ORDER BY jogadores.melhorPontuacao DESC
              ) AS posicao,
              jogadores.*
       FROM (
         SELECT u.id AS usuarioId, u.nome,
                (SELECT melhor.id
                 FROM partida melhor
                 WHERE melhor.usuario_id = u.id AND melhor.status = 'finalizada'
                 ORDER BY melhor.pontuacao_total DESC, melhor.finalizada_em DESC, melhor.id DESC
                 LIMIT 1) AS melhorPartidaId,
                MAX(p.pontuacao_total) AS melhorPontuacao
         FROM partida p JOIN usuario u ON u.id = p.usuario_id
         WHERE p.status = 'finalizada'
         GROUP BY u.id, u.nome
       ) jogadores
     ) classificacao
     WHERE ? = '' OR classificacao.nome LIKE CONCAT('%', ?, '%')
     ORDER BY classificacao.posicao
     LIMIT ?`,
    [busca, busca, limite]
  );
  res.json(linhas);
}));

module.exports = router;
