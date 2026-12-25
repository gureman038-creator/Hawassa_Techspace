
// ==========================================
// HAWASSA TECHSPACE - MAIN JAVASCRIPT
// ==========================================

// 1. CODING LAB
const codeInput = document.getElementById("codeInput");
const codePreview = document.getElementById("codePreview");
const runCode = document.getElementById("runCode");
const codingLanguage = document.getElementById("codingLanguage");
const languageStatus = document.getElementById("languageStatus");

const starterCode = {
  html: `<h1>Hello, TechSpace!</h1>
<p>I am learning HTML.</p>`,

  css: `body {
  background: #101b32;
  color: white;
  font-family: Arial;
  text-align: center;
  padding: 40px;
}

h1 {
  color: #55d6be;
}`,

  javascript: `document.body.innerHTML = "<h1>Hello, TechSpace!</h1><p>JavaScript is working!</p>";`,

  python: `name = "Girum"
print("Hello, " + name + "!")
print("Welcome to Python at TechSpace.")`
};

if (codingLanguage && codeInput) {
  codingLanguage.addEventListener("change", () => {
    const language = codingLanguage.value;
    codeInput.value = starterCode[language];
    if (languageStatus) {
      languageStatus.textContent = language.toUpperCase() + " editor";
    }
  });
}

function makeSafeScript(value) {
  return JSON.stringify(value).replace(/</g, "\\u003c");
}

function runPreview() {
  if (!codeInput || !codePreview || !codingLanguage) return;

  const language = codingLanguage.value;
  const code = codeInput.value;

  if (language === "html") {
    codePreview.srcdoc = code;
  }

  else if (language === "css") {
    codePreview.srcdoc = `
      <!doctype html>
      <html>
      <head><style>${code}</style></head>
      <body>
        <h1>CSS Practice</h1>
        <p>Change the CSS code to style this page.</p>
        <button>Practice button</button>
      </body>
      </html>`;
  }

  else if (language === "javascript") {
    codePreview.srcdoc = `
      <!doctype html>
      <html>
      <body>
        <h2>JavaScript Output</h2>
        <div id="result">Running your code...</div>
        <script>
          try {
            ${code}
          } catch (error) {
            document.getElementById("result").textContent =
              "Error: " + error.message;
          }
        <\/script>
      </body>
      </html>`;
  }

  else if (language === "python") {
    const safeCode = makeSafeScript(code);

    codePreview.srcdoc = `
      <!doctype html>
      <html>
      <head>
        <style>
          body {
            background: #101b32;
            color: #e8f1ff;
            font-family: monospace;
            padding: 18px;
          }
          pre { white-space: pre-wrap; }
        </style>
      </head>
      <body>
        <h3>Python Output</h3>
        <pre id="output">Loading Python runtime... Please wait.</pre>

        <script src="https://cdn.jsdelivr.net/pyodide/v0.27.7/full/pyodide.js"><\/script>
        <script>
          const pythonCode = ${safeCode};

          async function runPython() {
            const output = document.getElementById("output");

            try {
              const pyodide = await loadPyodide();

              pyodide.runPython(
                "import sys, io\\noutput = io.StringIO()\\nsys.stdout = output\\nsys.stderr = output"
              );

              await pyodide.runPythonAsync(pythonCode);

              output.textContent = pyodide.runPython("output.getvalue()");

              if (!output.textContent) {
                output.textContent = "Python ran successfully. No output was printed.";
              }
            } catch (error) {
              output.textContent = "Python error: " + error;
            }
          }

          runPython();
        <\/script>
      </body>
      </html>`;
  }
}

if (runCode) {
  runCode.addEventListener("click", runPreview);
}

if (codeInput && codePreview && codingLanguage) {
  runPreview();
}

// 2. MOBILE NAVIGATION
const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");

if (menuToggle && mainNav) {
  menuToggle.addEventListener("click", () => {
    const isOpen = mainNav.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.setAttribute(
      "aria-label",
      isOpen ? "Close navigation" : "Open navigation"
    );
  });

  mainNav.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
      mainNav.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
    });
  });
}

// 3. 3D ROTATING CUBE
const cube = document.getElementById("cube3d");
const rotateShape = document.getElementById("rotateShape");
let cubeTurn = 0;

if (cube && rotateShape) {
  rotateShape.addEventListener("click", () => {
    cubeTurn += 45;
    cube.style.transform =
      `rotateX(${-24 + cubeTurn / 3}deg) rotateY(${35 + cubeTurn}deg)`;
  });
}

// 4. ROBOTICS LED SIMULATOR
const ledToggle = document.getElementById("ledToggle");
const boardLed = document.getElementById("boardLed");
const ledState = document.getElementById("ledState");

if (ledToggle && boardLed && ledState) {
  ledToggle.addEventListener("click", () => {
    const isOn = ledToggle.getAttribute("aria-pressed") !== "true";

    ledToggle.setAttribute("aria-pressed", String(isOn));
    boardLed.classList.toggle("is-on", isOn);
    ledToggle.textContent = isOn ? "Turn LED off" : "Turn LED on";
    ledState.textContent = isOn ? "LED is on" : "LED is off";
  });
}

// 5. ENGLISH VOCABULARY QUIZ
const quizOptions = document.getElementById("quizOptions");

if (quizOptions) {
  quizOptions.addEventListener("click", event => {
    const button = event.target.closest("button[data-answer]");
    if (!button) return;

    const options = [...quizOptions.querySelectorAll("button")];

    options.forEach(option => {
      option.disabled = true;

      if (option.dataset.answer === "correct") {
        option.classList.add("correct-choice");
      }
    });

    const feedback = document.getElementById("quizFeedback");

    if (feedback) {
      if (button.dataset.answer === "correct") {
        feedback.textContent =
          "Correct! Curious means wanting to learn or know more. Great work!";
        feedback.style.color = "#16845f";
      } else {
        button.classList.add("wrong-choice");
        feedback.textContent =
          "Not quite. The correct answer is Wanting to learn or know more. Keep practising!";
        feedback.style.color = "#b65353";
      }
    }
  });
}

// 6. CURRENT YEAR
const year = document.getElementById("year");

if (year) {
  year.textContent = new Date().getFullYear();
}

