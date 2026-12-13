const PASSWORD = "613613";
const gate = document.getElementById("gate");
const birthday = document.getElementById("birthday");
const passwordInput = document.getElementById("password");
const passwordError = document.getElementById("password-error");

document.getElementById("toggle-password").addEventListener("click", (event) => {
  const visible = passwordInput.type === "text";
  passwordInput.type = visible ? "password" : "text";
  event.currentTarget.setAttribute("aria-label", visible ? "Tampilkan password" : "Sembunyikan password");
});

document.getElementById("password-form").addEventListener("submit", (event) => {
  event.preventDefault();
  if (passwordInput.value === PASSWORD) {
    gate.classList.remove("active");
    birthday.classList.add("active");
    window.scrollTo({ top: 0, behavior: "smooth" });
    launchConfetti(180);
  } else {
    passwordError.textContent = "Kode belum tepat. Coba lagi ♡";
    passwordInput.focus();
    gate.querySelector(".gate-card").animate(
      [{ transform: "translateX(-8px)" }, { transform: "translateX(8px)" }, { transform: "translateX(0)" }],
      { duration: 260 }
    );
  }
});

document.getElementById("start-games").addEventListener("click", () => {
  document.getElementById("games").scrollIntoView({ behavior: "smooth" });
});

const icons = ["🌷", "🎀", "🍓", "🧁", "✨", "🦋"];
const cards = [...icons, ...icons].sort(() => Math.random() - 0.5);
const memoryBoard = document.getElementById("memory-board");
let openCards = [];
let matchedPairs = 0;
let lockBoard = false;

cards.forEach((icon) => {
  const card = document.createElement("button");
  card.type = "button";
  card.className = "memory-card";
  card.dataset.icon = icon;
  card.setAttribute("aria-label", "Kartu tertutup");
  card.addEventListener("click", () => {
    if (lockBoard || card.classList.contains("flipped") || card.classList.contains("matched")) return;
    card.classList.add("flipped");
    card.setAttribute("aria-label", `Kartu ${icon}`);
    openCards.push(card);

    if (openCards.length === 2) {
      lockBoard = true;
      const [first, second] = openCards;
      if (first.dataset.icon === second.dataset.icon) {
        first.classList.add("matched");
        second.classList.add("matched");
        matchedPairs++;
        document.getElementById("memory-status").textContent = `${matchedPairs} / 6 pasangan`;
        openCards = [];
        lockBoard = false;
        if (matchedPairs === 6) {
          document.getElementById("memory-status").textContent = "Selesai! Kamu hebat ♡";
          launchConfetti(100);
        }
      } else {
        setTimeout(() => {
          first.classList.remove("flipped");
          second.classList.remove("flipped");
          first.setAttribute("aria-label", "Kartu tertutup");
          second.setAttribute("aria-label", "Kartu tertutup");
          openCards = [];
          lockBoard = false;
        }, 700);
      }
    }
  });
  memoryBoard.appendChild(card);
});

const catchArea = document.getElementById("catch-area");
const catchStart = document.getElementById("catch-start");
let caught = 0;
let catchTimer;
let spawnTimer;

catchStart.addEventListener("click", () => {
  caught = 0;
  document.getElementById("catch-count").textContent = "0";
  document.getElementById("catch-status").textContent = "Tangkap hatinya!";
  catchStart.hidden = true;

  spawnTimer = setInterval(() => {
    const heart = document.createElement("button");
    heart.type = "button";
    heart.className = "falling-heart";
    heart.textContent = "♡";
    heart.setAttribute("aria-label", "Tangkap hati");
    heart.style.left = `${10 + Math.random() * 82}%`;
    heart.addEventListener("click", () => {
      caught++;
      document.getElementById("catch-count").textContent = caught;
      heart.remove();
      if (caught >= 10) endCatch(true);
    });
    catchArea.appendChild(heart);
    setTimeout(() => heart.remove(), 3000);
  }, 450);

  catchTimer = setTimeout(() => endCatch(caught >= 10), 15000);
});

function endCatch(success) {
  clearInterval(spawnTimer);
  clearTimeout(catchTimer);
  catchArea.querySelectorAll(".falling-heart").forEach((heart) => heart.remove());
  catchStart.hidden = false;
  catchStart.textContent = success ? "Main lagi" : "Coba lagi";
  document.getElementById("catch-status").textContent = success ? "Berhasil! Penuh cinta untukmu ♡" : "Hampir! Kamu bisa lagi kok.";
  if (success) launchConfetti(100);
}

document.getElementById("wish-button").addEventListener("click", () => {
  const wish = document.getElementById("wish-input").value.trim();
  if (!wish) {
    document.getElementById("wish-status").textContent = "Tulis satu harapan dulu ya ♡";
    return;
  }
  document.getElementById("wish-status").textContent = "Harapanmu sudah terbang ke langit ✦";
  document.getElementById("wish-input").disabled = true;
  launchConfetti(140);
});

const canvas = document.getElementById("confetti");
const ctx = canvas.getContext("2d");
let confettiPieces = [];

function resizeCanvas() {
  canvas.width = window.innerWidth * devicePixelRatio;
  canvas.height = window.innerHeight * devicePixelRatio;
  ctx.setTransform(devicePixelRatio, 0, 0, devicePixelRatio, 0, 0);
}
window.addEventListener("resize", resizeCanvas);
resizeCanvas();

function launchConfetti(amount) {
  const colors = ["#df9dad", "#f4c6d1", "#e9b37c", "#fff1aa", "#c8a4d3"];
  for (let i = 0; i < amount; i++) {
    confettiPieces.push({
      x: Math.random() * window.innerWidth,
      y: -20 - Math.random() * window.innerHeight * .4,
      size: 5 + Math.random() * 7,
      color: colors[Math.floor(Math.random() * colors.length)],
      speedX: -2 + Math.random() * 4,
      speedY: 2 + Math.random() * 4,
      rotation: Math.random() * Math.PI,
      spin: -.08 + Math.random() * .16
    });
  }
  requestAnimationFrame(animateConfetti);
}

let confettiFrame;
function animateConfetti() {
  ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
  confettiPieces = confettiPieces.filter((piece) => piece.y < window.innerHeight + 30);
  confettiPieces.forEach((piece) => {
    piece.x += piece.speedX;
    piece.y += piece.speedY;
    piece.rotation += piece.spin;
    ctx.save();
    ctx.translate(piece.x, piece.y);
    ctx.rotate(piece.rotation);
    ctx.fillStyle = piece.color;
    ctx.fillRect(-piece.size / 2, -piece.size / 2, piece.size, piece.size * .65);
    ctx.restore();
  });
  if (confettiPieces.length) {
    confettiFrame = requestAnimationFrame(animateConfetti);
  } else {
    cancelAnimationFrame(confettiFrame);
  }
}
