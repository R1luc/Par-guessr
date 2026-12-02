const { jogo, planta } = require('../config');

// Distância em metros entre dois pontos da planta (x e y normalizados de 0 a 1)
function distanciaPlanta(x1, y1, x2, y2) {
  const dxPx = (x1 - x2) * planta.largura;
  const dyPx = (y1 - y2) * planta.altura;
  return Math.hypot(dxPx, dyPx) * planta.metrosPorPixel;
}

// Pontuação cai linearmente entre o raio máximo e a distância que zera os pontos.
function calcularPontos(distanciaM, dicasUsadas) {
  const distanciaAlemDaFaixaMaxima = Math.max(0, distanciaM - jogo.raioPontuacaoMaximaM);
  const distanciaComPontos = jogo.distanciaZeroPontosM - jogo.raioPontuacaoMaximaM;
  const fatorDistancia = Math.max(0, 1 - distanciaAlemDaFaixaMaxima / distanciaComPontos);
  const base = Math.round(jogo.pontosMax * fatorDistancia);
  const multiplicadorDicas = (1 - jogo.descontoDicaPercentual / 100) ** dicasUsadas;
  return Math.max(0, Math.round(base * multiplicadorDicas));
}

module.exports = { distanciaPlanta, calcularPontos };
