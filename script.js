// ===== Tijdgebonden begroeting =====
const greeting = document.getElementById("greeting");
const hour = new Date().getHours();

if (hour < 12) {
  greeting.textContent = "Goedemorgen";
} else if (hour < 18) {
  greeting.textContent = "Goedemiddag";
} else {
  greeting.textContent = "Goedenavond";
}

// ===== Hamburgermenu =====
const menuBtn = document.getElementById("menu-btn");
const menu = document.getElementById("menu");

menuBtn.addEventListener("click", () => {
  menu.classList.toggle("hidden");
});

// ===== Countdown =====
const countdownElement = document.getElementById("countdown");

// 👉 PAS DE DATUM AAN INDIEN NODIG
const targetDate = new Date("2026-02-01T00:00:00");

function updateCountdown() {
  const now = new Date();
  const difference = targetDate - now;

  if (difference <= 0) {
    countdownElement.textContent = "De countdown is afgelopen!";
    return;
  }

  const days = Math.floor(difference / (1000 * 60 * 60 * 24));
  const hours = Math.floor((difference / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((difference / (1000 * 60)) % 60);
  const seconds = Math.floor((difference / 1000) % 60);

  countdownElement.textContent =
    `${days} dagen ${hours} uur ${minutes} min ${seconds} sec`;
}

updateCountdown();
setInterval(updateCountdown, 1000);
