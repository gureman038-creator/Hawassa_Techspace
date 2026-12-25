const codeInput = document.getElementById("codeInput");
const codePreview = document.getElementById("codePreview");
const runCode = document.getElementById("runCode");

function runPreview() {
  // The sandboxed iframe keeps the exercise separate from the main page.
  codePreview.srcdoc = codeInput.value;
}
runCode.addEventListener("click", runPreview);
runPreview();

const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");
menuToggle.addEventListener("click", () => {
  const isOpen = mainNav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
});
mainNav.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    mainNav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

const cube = document.getElementById("cube3d");
let cubeTurn = 0;
document.getElementById("rotateShape").addEventListener("click", () => {
  cubeTurn += 45;
  cube.style.transform = `rotateX(${-24 + cubeTurn / 3}deg) rotateY(${35 + cubeTurn}deg)`;
});

const ledToggle = document.getElementById("ledToggle");
const boardLed = document.getElementById("boardLed");
const ledState = document.getElementById("ledState");
ledToggle.addEventListener("click", () => {
  const isOn = ledToggle.getAttribute("aria-pressed") !== "true";
  ledToggle.setAttribute("aria-pressed", String(isOn));
  boardLed.classList.toggle("is-on", isOn);
  ledToggle.textContent = isOn ? "Turn LED off" : "Turn LED on";
  ledState.textContent = isOn ? "LED is on" : "LED is off";
});

document.getElementById("quizOptions").addEventListener("click", event => {
  const button = event.target.closest("button[data-answer]");
  if (!button) return;
  const options = [...event.currentTarget.querySelectorAll("button")];
  options.forEach(option => {
    option.disabled = true;
    if (option.dataset.answer === "correct") option.classList.add("correct-choice");
  });
  const feedback = document.getElementById("quizFeedback");
  if (button.dataset.answer === "correct") {
    feedback.textContent = "Correct! Curious means wanting to learn or know more. Great work.";
    feedback.style.color = "#16845f";
  } else {
    button.classList.add("wrong-choice");
    feedback.textContent = "Not quite. The correct answer is “Wanting to learn or know more.” Keep practising!";
    feedback.style.color = "#b65353";
  }
});

document.getElementById("year").textContent = new Date().getFullYear();
