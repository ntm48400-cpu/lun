"use strict";

document.addEventListener("DOMContentLoaded", () => {
  const $ = (selector) => document.querySelector(selector);
  const $$ = (selector) => document.querySelectorAll(selector);

  // NAVIGATION
  function openPage(pageName) {
    $$(".page").forEach(page => page.classList.remove("active"));
    $$(".nav").forEach(button => button.classList.remove("active"));

    const page = $("#" + pageName);
    const nav = document.querySelector(`[data-page="${pageName}"]`);

    if (page) page.classList.add("active");
    if (nav) nav.classList.add("active");

    $("#sidebar").classList.remove("open");
  }

  $$(".nav").forEach(button => {
    button.addEventListener("click", () => {
      openPage(button.dataset.page);
    });
  });

  $$("[data-open]").forEach(button => {
    button.addEventListener("click", () => {
      openPage(button.dataset.open);
    });
  });

  $("#menuToggle").addEventListener("click", () => {
    $("#sidebar").classList.toggle("open");
  });

  // HORLOGE
  function updateClock() {
    $("#clock").textContent = new Date().toLocaleTimeString("fr-FR");
  }

  updateClock();
  setInterval(updateClock, 1000);

  // ASSISTANT LOCAL
  $("#chatForm").addEventListener("submit", event => {
    event.preventDefault();

    const input = $("#chatInput");
    const message = input.value.trim();

    if (!message) return;

    const messages = $("#chatMessages");

    const userMessage = document.createElement("p");
    userMessage.className = "user";
    userMessage.textContent = message;
    messages.appendChild(userMessage);

    const answer = document.createElement("p");
    answer.className = "bot";
    answer.textContent = "LUNAR AI : " + LunarModules.assistant(message);
    messages.appendChild(answer);

    input.value = "";
    messages.scrollTop = messages.scrollHeight;
  });

  // TERMINAL DE DEMONSTRATION
  $("#terminalForm").addEventListener("submit", event => {
    event.preventDefault();

    const input = $("#terminalInput");
    const output = $("#terminalOutput");
    const command = input.value.trim();

    if (!command) return;

    const result = LunarModules.terminal(command);

    if (result === "CLEAR") {
      output.textContent = "";
    } else {
      const line = document.createElement("div");
      line.textContent = "LUNAR $ " + command + "\n" + result;
      output.appendChild(line);
    }

    input.value = "";
    output.scrollTop = output.scrollHeight;
  });

  // CODE STUDIO
  $("#runCode").addEventListener("click", () => {
    const code = $("#codeInput").value;
    const preview = $("#preview");

    preview.srcdoc = code;
  });

  // NOTES
  $("#notesInput").value = LunarModules.load("notes");

  $("#saveNotes").addEventListener("click", () => {
    const success = LunarModules.save("notes", $("#notesInput").value);

    $("#notesStatus").textContent = success
      ? "Notes sauvegardées localement !"
      : "Impossible de sauvegarder les notes.";
  });

  // TEST DE REACTION
  let reactionStart = 0;
  let reactionTimer = null;
  let waiting = false;

  $("#reactionButton").addEventListener("click", () => {
    const button = $("#reactionButton");
    const text = $("#reactionText");

    if (waiting) {
      const elapsed = Math.round(performance.now() - reactionStart);

      clearTimeout(reactionTimer);
      waiting = false;
      button.textContent = "RECOMMENCER";
      button.style.background = "";
      text.textContent = "Ton temps : " + elapsed + " ms";
      return;
    }

    button.textContent = "ATTENDS...";
    button.style.background = "#a36b00";
    text.textContent = "Patiente jusqu'au signal vert.";

    waiting = true;

    reactionTimer = setTimeout(() => {
      if (!waiting) return;

      reactionStart = performance.now();
      button.textContent = "CLIQUE !";
      button.style.background = "#168c50";
    }, 1500 + Math.random() * 3000);
  });

  // CODE BREAKER
  let secretNumber = Math.floor(Math.random() * 10) + 1;

  $("#guessButton").addEventListener("click", () => {
    const guess = Number($("#guessInput").value);
    const result = $("#guessResult");

    if (!Number.isInteger(guess) || guess < 1 || guess > 10) {
      result.textContent = "Entre un nombre entre 1 et 10.";
      return;
    }

    if (guess === secretNumber) {
      result.textContent = "Bravo ! Tu as trouvé le nombre.";
      secretNumber = Math.floor(Math.random() * 10) + 1;
    } else if (guess < secretNumber) {
      result.textContent = "Plus grand ! Réessaie.";
    } else {
      result.textContent = "Plus petit ! Réessaie.";
    }
  });

  // EXPORT
  $("#exportData").addEventListener("click", () => {
    LunarModules.exportNotes();
  });

  // SONS OPTIONNELS
  $("#soundToggle").addEventListener("change", event => {
    LunarModules.save("sound", event.target.checked ? "on" : "off");
  });

  $("#soundToggle").checked = LunarModules.load("sound") === "on";

  // APERCU INITIAL
  $("#preview").srcdoc = $("#codeInput").value;
});