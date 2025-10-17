// script.js

document.addEventListener("keydown", function (e) {
  const player = document.getElementById("player");
  if (e.key === " ") {
    // Pulo
    if (!player.classList.contains("jump")) {
      player.classList.add("jump");
      setTimeout(() => player.classList.remove("jump"), 500);
    }
  }
});

// Adicionando a animação de pulo via CSS dinamicamente
const style = document.createElement("style");
style.innerHTML = `
  .jump {
    animation: pulo 0.5s ease;
  }

  @keyframes pulo {
    0% { bottom: 10px; }
    50% { bottom: 100px; }
    100% { bottom: 10px; }
  }
`;
document.head.appendChild(style);

// Checando colisão a cada intervalo
setInterval(() => {
  const player = document.getElementById("player");
  const obstaculo = document.getElementById("obstaculo");

  const playerRect = player.getBoundingClientRect();
  const obsRect = obstaculo.getBoundingClientRect();

  if (
    playerRect.right > obsRect.left &&
    playerRect.left < obsRect.right &&
    playerRect.bottom > obsRect.top &&
    playerRect.top < obsRect.bottom
  ) {
    alert("Game Over!");
    window.location.href = "index.php";
  }
}, 10);
