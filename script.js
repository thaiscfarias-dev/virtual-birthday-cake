const cakeScene = document.querySelector("#candleButton");
const statusText = document.querySelector("#status");
const instruction = document.querySelector("#instruction");

let isLit = true;
let relightTimer;

function scheduleRelight() {
  window.clearTimeout(relightTimer);

  // A chama volta depois de um intervalo imprevisível entre 3 e 10 segundos.
  const delay = 3000 + Math.random() * 7000;

  relightTimer = window.setTimeout(() => {
    isLit = true;
    cakeScene.classList.remove("is-out");
    cakeScene.setAttribute("aria-label", "Apagar a vela");
    statusText.textContent = "A chama voltou a brilhar. ✨";
    instruction.textContent = "A magia acendeu a velinha de novo.";
  }, delay);
}

cakeScene.addEventListener("click", () => {
  if (isLit) {
    isLit = false;
    cakeScene.classList.add("is-out");
    cakeScene.setAttribute("aria-label", "A vela está apagada. Aguarde ela reacender.");
    statusText.textContent = "Pedido feito? A chama pode voltar a qualquer momento...";
    instruction.textContent = "Desejo enviado para o universo. 💫";
    scheduleRelight();
    return;
  }

  // Um novo toque enquanto apagada não antecipa o reacendimento.
  statusText.textContent = "Shhh... deixe a magia acontecer.";
});

