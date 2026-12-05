
/* ==========================================
   FÁCIL — INDEPENDENT CONJUGATION TRAINER
   Mexican Spanish | A1 foundations
   ========================================== */

(() => {
  const verbs = [
    {
      infinitive: "hablar",
      meaning: "to speak",
      type: "AR",
      forms: ["hablo", "hablas", "habla", "hablamos", "hablan"],
      example: "Yo hablo español.",
      translation: "I speak Spanish."
    },
    {
      infinitive: "comer",
      meaning: "to eat",
      type: "ER",
      forms: ["como", "comes", "come", "comemos", "comen"],
      example: "Nosotros comemos juntos.",
      translation: "We eat together."
    },
    {
      infinitive: "vivir",
      meaning: "to live",
      type: "IR",
      forms: ["vivo", "vives", "vive", "vivimos", "viven"],
      example: "Ella vive en México.",
      translation: "She lives in Mexico."
    },
    {
      infinitive: "ser",
      meaning: "to be",
      type: "IRREGULAR",
      forms: ["soy", "eres", "es", "somos", "son"],
      example: "Yo soy estudiante.",
      translation: "I am a student."
    },
    {
      infinitive: "estar",
      meaning: "to be",
      type: "IRREGULAR",
      forms: ["estoy", "estás", "está", "estamos", "están"],
      example: "Ellos están en casa.",
      translation: "They are at home."
    },
    {
      infinitive: "tener",
      meaning: "to have",
      type: "IRREGULAR",
      forms: ["tengo", "tienes", "tiene", "tenemos", "tienen"],
      example: "Yo tengo una pregunta.",
      translation: "I have a question."
    }
  ];

  const subjects = [
    { label: "Yo", english: "I", index: 0 },
    { label: "Tú", english: "You (informal)", index: 1 },
    { label: "Él / Ella / Usted", english: "He / She / You (formal)", index: 2 },
    { label: "Nosotros / Nosotras", english: "We", index: 3 },
    { label: "Ellos / Ellas / Ustedes", english: "They / You all", index: 4 }
  ];

  const state = {
    verbIndex: 0,
    subjectIndex: 0,
    score: 0,
    attempts: 0,
    answer: "",
    feedback: "",
    showTable: true
  };

  function currentVerb() {
    return verbs[state.verbIndex];
  }

  function randomQuestion() {
    state.verbIndex = Math.floor(Math.random() * verbs.length);
    state.subjectIndex = Math.floor(Math.random() * subjects.length);
    state.answer = "";
    state.feedback = "";
    render();
  }

  function renderTable(verb) {
    return subjects.map((subject, index) => `
      <div class="conjugation-row">
        <span>${subject.label}</span>
        <strong>${verb.forms[index]}</strong>
        <small>${subject.english}</small>
      </div>
    `).join("");
  }

  function render() {
    const root = document.getElementById("app");
    if (!root) return;

    const verb = currentVerb();
    const subject = subjects[state.subjectIndex];

    root.innerHTML = `
      <section class="page conjugation-page">
        <p class="eyebrow">Independent practice</p>
        <h1>Conjugation trainer</h1>
        <p>Master Spanish verbs one form at a time.</p>

        <div class="stats-grid">
          <article class="stat-card">
            <span>Correct answers</span>
            <strong>${state.score}</strong>
          </article>
          <article class="stat-card">
            <span>Questions attempted</span>
            <strong>${state.attempts}</strong>
          </article>
          <article class="stat-card">
            <span>Verb families</span>
            <strong>3 + irregular</strong>
          </article>
        </div>

        <article class="teaching-card">
          <p class="eyebrow">${verb.type} VERB</p>
          <h2>${verb.infinitive}</h2>
          <p>Meaning: ${verb.meaning}</p>
          <h3>Present tense conjugation</h3>
          <div class="conjugation-table">
            ${renderTable(verb)}
          </div>
          <div class="example-row">
            <div>
              <strong>${verb.example}</strong>
              <span>${verb.translation}</span>
            </div>
          </div>
        </article>

        <article class="question-card">
          <p class="eyebrow">Your turn</p>
          <h2>How do you conjugate <strong>${verb.infinitive}</strong> for:</h2>
          <h2 class="conjugation-subject">${subject.label}?</h2>

          <p class="conjugation-hint">Choose the correct present-tense form.</p>

          <div class="answer-list">
            ${[0, 1, 2].map(offset => {
              const options = [
                verb.forms[subject.index],
                verb.forms[(subject.index + 1) % 5],
                verb.forms[(subject.index + 2) % 5]
              ];
              const option = options[offset];
              return `
                <button class="answer-option"
                  data-conjugation-answer="${option}"
                  ${state.feedback ? "disabled" : ""}>
                  ${option}
                </button>
              `;
            }).join("")}
          </div>

          ${state.feedback ? `
            <div class="feedback ${state.feedback === "correct" ? "correct" : "incorrect"}">
              <h3>${state.feedback === "correct" ? "¡Muy bien! 🎉" : "Not quite — keep learning!"}</h3>
              <p>${state.feedback === "correct"
                ? `Correct! ${subject.label} ${verb.forms[subject.index]} is the right form.`
                : `The correct answer is "${verb.forms[subject.index]}". Look at the conjugation table to understand the pattern.`}</p>
              <button class="primary-button" id="next-conjugation">Next question →</button>
            </div>
          ` : ""}
        </article>

        <button class="secondary-button" id="new-conjugation">Choose another verb</button>
      </section>
    `;
  }

  document.addEventListener("click", event => {
    const answerButton = event.target.closest("[data-conjugation-answer]");
    const nextButton = event.target.closest("#next-conjugation");
    const newButton = event.target.closest("#new-conjugation");

    if (answerButton && !state.feedback) {
      const correct = answerButton.dataset.conjugationAnswer ===
        currentVerb().forms[state.subjectIndex];

      state.attempts++;
      if (correct) state.score++;

      state.feedback = correct ? "correct" : "incorrect";
      render();
    }

    if (nextButton || newButton) randomQuestion();
  });

  document.addEventListener("click", event => {
    const navButton = event.target.closest('[data-page="conjugations"]');
    if (navButton) render();
  });

  window.FacilConjugations = {
    render,
    verbs
  };
})();
