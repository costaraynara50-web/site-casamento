/* =========================================================
   1. CONTAGEM REGRESSIVA PARA 21/03/2027 ÀS 17:00H
   ========================================================= */
const dataCasamento = new Date(2027, 2, 21, 17, 0, 0).getTime();

function atualizarContador() {
  const agora = new Date().getTime();
  const diferenca = dataCasamento - agora;

  if (diferenca > 0) {
    const dias = Math.floor(diferenca / (1000 * 60 * 60 * 24));
    const horas = Math.floor((diferenca % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutos = Math.floor((diferenca % (1000 * 60 * 60)) / (1000 * 60));
    const segundos = Math.floor((diferenca % (1000 * 60)) / 1000);

    document.getElementById("dias").innerText = String(dias).padStart(2, '0');
    document.getElementById("horas").innerText = String(horas).padStart(2, '0');
    document.getElementById("minutos").innerText = String(minutos).padStart(2, '0');
    document.getElementById("segundos").innerText = String(segundos).padStart(2, '0');
  } else {
    document.getElementById("contador").innerHTML = "<p style='font-size:1.5rem;'>🎉 Chegou o grande dia de Ayrton &amp; Raynara! 🎉</p>";
  }
}
setInterval(atualizarContador, 1000);
atualizarContador();

/* =========================================================
   2. RSVP VIA WHATSAPP (COM ESCOLHA DO DESTINATÁRIO)
   ========================================================= */
const formRsvp = document.getElementById("formRsvp");
formRsvp.addEventListener("submit", function(e) {
  e.preventDefault();

  const numeroEscolhido = document.getElementById("destinatarioNoivo").value;
  const nome = document.getElementById("nomeConvidado").value.trim();
  const qtd = document.getElementById("qtdPessoas").value;
  const restricao = document.getElementById("restricaoAlimentar").value.trim();

  let texto = `*Confirmação de Presença - Casamento Ayrton & Raynara*\n\n` +
              `👤 *Convidado:* ${nome}\n` +
              `👥 *Pessoas confirmadas:* ${qtd}\n`;

  if (restricao) {
    texto += `🥗 *Restrição alimentar:* ${restricao}\n`;
  }
  texto += `\n_Confirmado via site oficial do casamento!_`;

  const link = `https://api.whatsapp.com/send?phone=${numeroEscolhido}&text=${encodeURIComponent(texto)}`;
  window.open(link, "_blank");
});

/* =========================================================
   3. COPIAR CHAVE PIX (APENAS NÚMEROS DO CPF)
   ========================================================= */
const btnCopiarPix = document.getElementById("btnCopiarPix");
btnCopiarPix.addEventListener("click", function() {
  const chaveLimpa = document.getElementById("chavePixLimpa").innerText;
  navigator.clipboard.writeText(chaveLimpa).then(() => {
    btnCopiarPix.innerText = "Copiado! ✓";
    setTimeout(() => btnCopiarPix.innerText = "Copiar Chave", 2000);
  });
});

/* =========================================================
   4. MINI JOGO OFFLINE ESTILO DINO (CORRIDA DOS NOIVOS)
   ========================================================= */
const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

const btnPulo = document.getElementById("btnPulo");
const btnReiniciar = document.getElementById("btnReiniciar");
const placarAtualEl = document.getElementById("placarAtual");
const recordeEl = document.getElementById("recorde");

let gravidade = 0.6;
let score = 0;
let recorde = 0;
let gameOver = false;
let frameCount = 0;
let animId = null;

const jogador = {
  x: 40,
  y: 140,
  largura: 28,
  altura: 34,
  velY: 0,
  noChao: true
};

let obstaculos = [];
const tiposObstaculos = ["🌧️", "🚗", "⏰", "📦"];

function resetarJogo() {
  jogador.y = 140;
  jogador.velY = 0;
  jogador.noChao = true;
  obstaculos = [];
  score = 0;
  frameCount = 0;
  gameOver = false;
  placarAtualEl.innerText = score;
  if (animId) cancelAnimationFrame(animId);
  loopJogo();
}

function pular() {
  if (gameOver) {
    resetarJogo();
    return;
  }
  if (jogador.noChao) {
    jogador.velY = -11;
    jogador.noChao = false;
  }
}

window.addEventListener("keydown", (e) => {
  if (e.code === "Space" || e.code === "ArrowUp") {
    e.preventDefault();
    pular();
  }
});
btnPulo.addEventListener("click", pular);
btnReiniciar.addEventListener("click", resetarJogo);
canvas.addEventListener("touchstart", (e) => {
  e.preventDefault();
  pular();
});

function loopJogo() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  // Linha do chão
  ctx.strokeStyle = "#92A8D1";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(0, 175);
  ctx.lineTo(canvas.width, 175);
  ctx.stroke();

  // Movimento vertical do jogador
  jogador.velY += gravidade;
  jogador.y += jogador.velY;

  if (jogador.y >= 140) {
    jogador.y = 140;
    jogador.velY = 0;
    jogador.noChao = true;
  }

  // Desenhar noivos
  ctx.font = "26px sans-serif";
  ctx.fillText("👰🤵", jogador.x, jogador.y + 26);

  // Gerar obstáculos aleatórios
  frameCount++;
  if (frameCount % 90 === 0 && Math.random() > 0.25) {
    const emojiSort = tiposObstaculos[Math.floor(Math.random() * tiposObstaculos.length)];
    obstaculos.push({
      x: canvas.width,
      y: 145,
      largura: 24,
      altura: 26,
      emoji: emojiSort
    });
  }

  // Desenhar e mover obstáculos
  for (let i = 0; i < obstaculos.length; i++) {
    const obs = obstaculos[i];
    obs.x -= 4.5;

    ctx.font = "24px sans-serif";
    ctx.fillText(obs.emoji, obs.x, obs.y + 24);

    if (
      jogador.x < obs.x + obs.largura &&
      jogador.x + jogador.largura > obs.x &&
      jogador.y < obs.y + obs.altura &&
      jogador.y + jogador.altura > obs.y
    ) {
      gameOver = true;
    }
  }

  // Pontuação e limpeza de obstáculos
  obstaculos = obstaculos.filter(obs => {
    if (obs.x + obs.largura < 0) {
      score += 10;
      placarAtualEl.innerText = score;
      if (score > recorde) {
        recorde = score;
        recordeEl.innerText = recorde;
      }
      return false;
    }
    return true;
  });

  if (!gameOver) {
    animId = requestAnimationFrame(loopJogo);
  } else {
    ctx.fillStyle = "rgba(45, 62, 80, 0.88)";
    ctx.fillRect(60, 45, canvas.width - 120, 100);
    ctx.fillStyle = "#ffffff";
    ctx.font = "bold 18px 'Montserrat', sans-serif";
    ctx.textAlign = "center";
    ctx.fillText("Fim de Jogo! Ops, atraso no altar!", canvas.width / 2, 80);
    ctx.font = "14px 'Montserrat', sans-serif";
    ctx.fillText("Pressione Espaço ou clique em Reiniciar Jogo", canvas.width / 2, 110);
    ctx.textAlign = "start";
  }
}

resetarJogo();