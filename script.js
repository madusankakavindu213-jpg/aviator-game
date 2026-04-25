let multiplier = 1.00;
let running = false;

function startGame() {
  running = true;
  multiplier = 1.00;

  let interval = setInterval(() => {
    if (!running) return clearInterval(interval);

    multiplier += 0.05;
    document.getElementById("multiplier").innerText = multiplier.toFixed(2) + "x";

    if (Math.random() < 0.02) {
      running = false;
      alert("💥 Crashed at " + multiplier.toFixed(2) + "x");
    }

  }, 100);
}

function cashOut() {
  if (running) {
    running = false;
    alert("💰 Cashed out at " + multiplier.toFixed(2) + "x");
  }
}