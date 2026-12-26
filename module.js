 "use strict";

const LunarModules = {
  assistant(message) {
    const text = message.toLowerCase();

    if (text.includes("bonjour") || text.includes("salut")) {
      return "Salut ! Bienvenue dans LUNAR X.";
    }

    if (text.includes("html")) {
      return "HTML sert à construire la structure d'une page web.";
    }

    if (text.includes("css")) {
      return "CSS permet de personnaliser le design de ton site.";
    }

    if (text.includes("javascript") || text.includes("js")) {
      return "JavaScript ajoute des interactions à ton site.";
    }

    if (text.includes("python")) {
      return "Python est un langage polyvalent, idéal pour apprendre à programmer.";
    }

    if (text.includes("aide") || text.includes("help")) {
      return "Tu peux me poser des questions sur le code, les projets et l'informatique.";
    }

    if (text.includes("lunar")) {
      return "LUNAR X est ton univers numérique personnel.";
    }

    return LUNAR_DATA.assistantAnswers[
      Math.floor(Math.random() * LUNAR_DATA.assistantAnswers.length)
    ];
  },

  terminal(command) {
    const cmd = command.trim().toLowerCase();

    if (cmd === "clear") return "CLEAR";

    return LUNAR_DATA.terminalCommands[cmd] ||
      "Commande inconnue. Tape help pour afficher les commandes.";
  },

  save(key, value) {
    try {
      localStorage.setItem("lunar_" + key, value);
      return true;
    } catch (error) {
      return false;
    }
  },

  load(key) {
    try {
      return localStorage.getItem("lunar_" + key) || "";
    } catch (error) {
      return "";
    }
  },

  exportNotes() {
    const content = this.load("notes");
    const blob = new Blob([content], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "lunar-notes.txt";
    link.click();

    URL.revokeObjectURL(url);
  }
};