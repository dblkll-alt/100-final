const discoverBtn = document.getElementById("discoverBtn");
const learnBtn = document.getElementById("learnBtn");
const restartBtn = document.getElementById("restartBtn");

const progressFill = document.getElementById("progressFill");
const percent = document.getElementById("percent");
const resultText = document.getElementById("resultText");
const metricCard = document.getElementById("metricCard");

function startDiagnosticMotion() {
  let value = 0;

  progressFill.style.width = "0%";
  percent.textContent = "0%";
  resultText.classList.remove("show");
  metricCard.classList.remove("active");

  setTimeout(() => {
    progressFill.style.width = "87%";

    const interval = setInterval(() => {
      value++;
      percent.textContent = value + "%";

      if (value >= 87) {
        clearInterval(interval);
        resultText.classList.add("show");
        metricCard.classList.add("active");
      }
    }, 18);
  }, 400);
}

discoverBtn.addEventListener("click", () => {
  document.getElementById("services").scrollIntoView({ behavior: "smooth" });
  startDiagnosticMotion();
});

learnBtn.addEventListener("click", () => {
  document.getElementById("diagnostics").scrollIntoView({ behavior: "smooth" });
});

restartBtn.addEventListener("click", () => {
  document.getElementById("home").scrollIntoView({ behavior: "smooth" });
  startDiagnosticMotion();
});

window.addEventListener("load", startDiagnosticMotion);