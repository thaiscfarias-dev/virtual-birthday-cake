const cakeScene = document.querySelector("#candleButton");
const statusText = document.querySelector("#status");
const instruction = document.querySelector("#instruction");

let isLit = true;
let relightTimer;
let relightCount = 0;
const relightLimit = Math.floor(Math.random() * 6) + 3;

function celebrate() {
  document.body.classList.add("celebration");
  statusText.textContent = "🎉 Você conseguiu! Um desejo, muitas possibilidades. 👏";
  instruction.textContent = "A magia aconteceu. A velinha descansou por aqui.";
  cakeScene.setAttribute("aria-label", "A vela apagou definitivamente. Celebração!");
  cakeScene.disabled = true;

  const confetti = document.createElement("div");
  confetti.className = "confetti";
  confetti.setAttribute("aria-hidden", "true");

  const pieces = 48;
  for (let i = 0; i < pieces; i += 1) {
    const piece = document.createElement("span");
    piece.className = "confetti-piece";
    piece.style.setProperty("--x", `${Math.random() * 100}vw`);
    piece.style.setProperty("--delay", `${Math.random() * 1.8}s`);
    piece.style.setProperty("--duration", `${2.8 + Math.random() * 2.2}s`);
    piece.style.setProperty("--drift", `${(Math.random() - 0.5) * 180}px`);
    piece.style.setProperty("--rotation", `${Math.random() * 720 - 360}deg`);
    confetti.appendChild(piece);
  }

  document.body.appendChild(confetti);
}

function scheduleRelight() {
  window.clearTimeout(relightTimer);

  // A chama volta depois de um intervalo imprevisível entre 3 e 10 segundos.
  const delay = 3000 + Math.random() * 7000;

  relightTimer = window.setTimeout(() => {
    isLit = true;
    relightCount += 1;
    cakeScene.classList.remove("is-out");
    cakeScene.setAttribute("aria-label", "Apagar a vela");
    statusText.textContent = "A chama voltou a brilhar. ✨";
    instruction.textContent = "A magia acendeu a velinha de novo.";
  }, delay);
}

cakeScene.addEventListener("click", () => {
  if (!isLit) {
    // Um novo toque enquanto apagada não antecipa o reacendimento.
    statusText.textContent = "Shhh... deixe a magia acontecer.";
    return;
  }

  isLit = false;
  cakeScene.classList.add("is-out");

  if (relightCount >= relightLimit) {
    celebrate();
    return;
  }

  cakeScene.setAttribute("aria-label", "A vela está apagada. Aguarde ela reacender.");
  statusText.textContent = "Pedido feito? A chama pode voltar a qualquer momento...";
  instruction.textContent = "Desejo enviado para o universo. 💫";
  scheduleRelight();
});
