
/* =========================================
   FÁCIL — MAIN LEARNING ENGINE
   ========================================= */

const Facil = {
  currentPage: "dashboard",
  currentLesson: 0,
  currentQuestion: 0,
  selectedAnswer: null,
  answered: false,
  score: 0,

  lessons: [
    {
      title: "First conversations",
      level: "A1",
      description: "Learn greetings and basic introductions.",
      teaching: "Spanish greetings change depending on the situation. Hola means hello. Buenos días means good morning. Mucho gusto means nice to meet you.",
      examples: [
        ["Hola", "Hello"],
        ["Buenos días", "Good morning"],
        ["¿Cómo estás?", "How are you?"],
        ["Mucho gusto", "Nice to meet you"]
      ],
      questions: [
        { q: "How do you say hello in Spanish?", a: ["Hola", "Gracias", "Adiós"], correct: 0, explanation: "Hola means hello. It is commonly used throughout the Spanish-speaking world." },
        { q: "What does 'Buenos días' mean?", a: ["Good night", "Good morning", "Goodbye"], correct: 1, explanation: "Buenos días means good morning." },
        { q: "How do you say 'Thank you'?", a: ["Por favor", "Perdón", "Gracias"], correct: 2, explanation: "Gracias means thank you. Por favor means please." }
      ]
    },
    {
      title: "SER vs. ESTAR",
      level: "A1",
      description: "Understand the two most important Spanish verbs.",
      teaching: "Spanish has two verbs for 'to be.' SER usually describes identity, characteristics, origin, and time. ESTAR usually describes location, conditions, and temporary states. Context matters, and some uses overlap.",
      examples: [
        ["Soy estudiante.", "I am a student."],
        ["Ella es mexicana.", "She is Mexican."],
        ["Estoy cansado.", "I am tired."],
        ["Estamos en casa.", "We are at home."]
      ],
      questions: [
        { q: "Complete: Yo ___ estudiante.", a: ["estoy", "soy", "eres"], correct: 1, explanation: "Use soy, from SER, to describe identity or profession. Yo soy = I am." },
        { q: "Complete: Ella ___ cansada.", a: ["es", "son", "está"], correct: 2, explanation: "Use está, from ESTAR, to describe how someone feels or their current condition." },
        { q: "Complete: Nosotros ___ en México.", a: ["estamos", "somos", "están"], correct: 0, explanation: "Use estamos because location generally takes ESTAR." }
      ]
    },
    {
      title: "POR vs. PARA",
      level: "A1",
      description: "Learn how to express reasons, destinations, and purposes.",
      teaching: "PARA often expresses purpose, destination, or a deadline. POR often expresses cause, exchange, duration, or movement through an area. The best choice depends on what you mean.",
      examples: [
        ["Esto es para ti.", "This is for you."],
        ["Estudio para aprender.", "I study in order to learn."],
        ["Gracias por ayudarme.", "Thank you for helping me."],
        ["Caminamos por el parque.", "We walk through the park."]
      ],
      questions: [
        { q: "Este regalo es ___ ti. (This gift is for you.)", a: ["por", "para", "de"], correct: 1, explanation: "Use PARA for the intended recipient: para ti = for you." },
        { q: "Gracias ___ venir.", a: ["para", "con", "por"], correct: 2, explanation: "Use POR to express the reason for gratitude: gracias por venir." },
        { q: "Estudio ___ aprender español.", a: ["para", "por", "a"], correct: 0, explanation: "Use PARA to express purpose: studying in order to learn Spanish." }
      ]
    },
    {
      title: "Possessive words",
      level: "A1",
      description: "Say my, your, his, her, and our.",
      teaching: "Spanish possessives usually come before the noun. Mi means my, tu means your, su can mean his, her, or your formal, and nuestro means our. Possessives agree with the thing owned in number, and sometimes gender.",
      examples: [
        ["Mi casa", "My house"],
        ["Tu familia", "Your family"],
        ["Su libro", "His or her book"],
        ["Nuestra comida", "Our food"]
      ],
      questions: [
        { q: "Complete: María ama a ___ familia.", a: ["mi", "su", "tu"], correct: 1, explanation: "Su means her in this sentence. María ama a su familia = María loves her family." },
        { q: "How do you say 'my house'?", a: ["Tu casa", "Su casa", "Mi casa"], correct: 2, explanation: "Mi means my. Mi casa = my house." },
        { q: "How do you say 'our house'?", a: ["Nuestra casa", "Su casa", "Mi casa"], correct: 0, explanation: "Nuestra means our when referring to a feminine singular noun such as casa." }
      ]
    },
    {
      title: "The personal A",
      level: "A1",
      description: "Understand when Spanish uses the word 'a' before people.",
      teaching: "Spanish often places a before a specific person who is the direct object of a verb. This is called the personal A. It does not usually translate directly into English.",
      examples: [
        ["Veo a María.", "I see María."],
        ["Conozco a tu hermano.", "I know your brother."],
        ["Amo a mi familia.", "I love my family."],
        ["Veo la casa.", "I see the house."]
      ],
      questions: [
        { q: "Complete: Veo ___ María.", a: ["a", "para", "por"], correct: 0, explanation: "Use the personal A before a specific person who receives the action: veo a María." },
        { q: "Which sentence is correct?", a: ["Conozco tu hermano.", "Conozco a tu hermano.", "Conozco para tu hermano."], correct: 1, explanation: "Use the personal A before tu hermano because he is a specific person." },
        { q: "Complete: Veo ___ casa.", a: ["a la", "por la", "la"], correct: 2, explanation: "The personal A is generally not used before ordinary objects. Veo la casa = I see the house." }
      ]
    }
  ],

  state: {
    completedLessons: [],
    vocabulary: [],
    streak: 0,
    totalCorrect: 0
  },

  init() {
    try {
      const saved = JSON.parse(localStorage.getItem("facil-progress"));
      if (saved) this.state = { ...this.state, ...saved };
    } catch (error) {
      console.warn("Fácil progress could not be loaded.", error);
    }

    document.addEventListener("click", (event) => {
      const pageButton = event.target.closest("[data-page]");
      const lessonButton = event.target.closest("[data-lesson]");
      const answerButton = event.target.closest("[data-answer]");
      const nextButton = event.target.closest("[data-next]");
      const saveButton = event.target.closest("[data-save-word]");

      if (pageButton) {
        event.preventDefault();
        this.navigate(pageButton.dataset.page);
      }

      if (lessonButton) {
        this.startLesson(Number(lessonButton.dataset.lesson));
      }

      if (answerButton) {
        this.answerQuestion(Number(answerButton.dataset.answer));
      }

      if (nextButton) {
        this.nextQuestion();
      }

      if (saveButton) {
        this.addVocabulary(saveButton.dataset.saveWord);
      }
    });

    this.render();
  },

  save() {
    try {
      localStorage.setItem("facil-progress", JSON.stringify(this.state));
    } catch (error) {
      console.warn("Fácil could not save progress.", error);
    }
  },

  navigate(page) {
    this.currentPage = page;
    this.render();
  },

  startLesson(index) {
    if (!this.lessons[index]) return;
    this.currentLesson = index;
    this.currentQuestion = 0;
    this.selectedAnswer = null;
    this.answered = false;
    this.score = 0;
    this.currentPage = "lesson";
    this.render();
  },

  answerQuestion(choice) {
    if (this.answered) return;

    const question = this.lessons[this.currentLesson].questions[this.currentQuestion];
    this.selectedAnswer = choice;
    this.answered = true;

    if (choice === question.correct) {
      this.score++;
      this.state.totalCorrect++;
    }

    this.save();
    this.render();
  },

  nextQuestion() {
    const questions = this.lessons[this.currentLesson].questions;

    if (this.currentQuestion < questions.length - 1) {
      this.currentQuestion++;
      this.selectedAnswer = null;
      this.answered = false;
      this.render();
    } else {
      this.completeLesson();
    }
  },

  completeLesson() {
    if (!this.state.completedLessons.includes(this.currentLesson)) {
      this.state.completedLessons.push(this.currentLesson);
    }

    const today = new Date().toISOString().slice(0, 10);
    if (this.lastActivity !== today) {
      this.state.streak = Math.max(1, this.state.streak || 0);
      this.lastActivity = today;
    }

    this.save();
    this.currentPage = "lesson-complete";
    this.render();
  },

  addVocabulary(word) {
    if (!this.state.vocabulary.includes(word)) {
      this.state.vocabulary.push(word);
      this.save();
      this.render();
    }
  },

  render() {
    const app = document.getElementById("app");
    if (!app) return;

    const pages = {
      dashboard: () => this.dashboard(),
      lessons: () => this.lessonList(),
      practice: () => this.practicePage(),
      vocabulary: () => this.vocabularyPage(),
      progress: () => this.progressPage(),
      lesson: () => this.lessonPage(),
      "lesson-complete": () => this.completionPage(),
      conjugations: () => window.FacilConjugations
        ? window.FacilConjugations.render()
        : '<div class="empty-state">The conjugation trainer is loading. Please refresh the page.</div>'
    };

    app.innerHTML = (pages[this.currentPage] || pages.dashboard)();

    document.querySelectorAll("[data-page]").forEach(button => {
      button.classList.toggle("active", button.dataset.page === this.currentPage ||
        (this.currentPage === "lesson" && button.dataset.page === "lessons"));
    });

    const streak = document.getElementById("header-streak");
    if (streak) streak.textContent = this.state.streak || 0;
  },

  dashboard() {
    const completed = this.state.completedLessons.length;

    return `
      <section class="page">
        <p class="eyebrow">YOUR LEARNING JOURNEY</p>
        <section class="hero">
          <div>
            <p class="eyebrow">¡HOLA! WELCOME BACK</p>
            <h1>Spanish starts with one small step.</h1>
            <p>Build confidence in Spanish with clear lessons, practical examples, and a little practice every day.</p>
            <div class="hero-actions">
              <button class="primary-button" data-lesson="${Math.min(completed, this.lessons.length - 1)}">Continue learning →</button>
              <button class="secondary-button" data-page="lessons">Explore lessons</button>
            </div>
          </div>
          <div class="hero-art" aria-hidden="true">👨🏻‍🏫</div>
        </section>

        <div class="stats-grid">
          <div class="stat-card"><span>Lessons completed</span><strong>${completed}</strong></div>
          <div class="stat-card"><span>Correct answers</span><strong>${this.state.totalCorrect}</strong></div>
          <div class="stat-card"><span>Day streak</span><strong>🔥 ${this.state.streak || 0}</strong></div>
        </div>

        <div class="section-heading">
          <h2>Your learning path</h2>
          <button class="text-button" data-page="lessons">View all →</button>
        </div>
        <div class="lesson-grid">
          ${this.lessons.slice(0, 3).map((lesson, i) => this.lessonCard(lesson, i)).join("")}
        </div>
      </section>`;
  },

  lessonCard(lesson, index) {
    const done = this.state.completedLessons.includes(index);
    return `
      <article class="lesson-card">
        <span class="level-tag">${lesson.level}</span>
        ${done ? '<span class="completed-label">✓ Completed</span>' : ""}
        <h3>${lesson.title}</h3>
        <p>${lesson.description}</p>
        <button class="secondary-button" data-lesson="${index}">${done ? "Practice again" : "Start lesson"} →</button>
      </article>`;
  },

  lessonList() {
    return `
      <section class="page">
        <p class="eyebrow">YOUR COURSE</p>
        <h1>My lessons</h1>
        <p>Learn step by step, from your first Spanish words to more advanced conversations.</p>
        <div class="lesson-grid">
          ${this.lessons.map((lesson, i) => this.lessonCard(lesson, i)).join("")}
        </div>
      </section>`;
  },

  practicePage() {
    return `
      <section class="page">
        <p class="eyebrow">BUILD YOUR SKILLS</p>
        <h1>Practice makes progress.</h1>
        <p>Choose a topic to revisit. Each lesson includes an explanation, examples, and questions.</p>
        <div class="lesson-grid">
          ${this.lessons.map((lesson, i) => this.lessonCard(lesson, i)).join("")}
        </div>
        <div class="section-heading"><h2>Independent verb practice</h2></div>
        <article class="lesson-card">
          <h3>Conjugation trainer</h3>
          <p>Practice Spanish verbs and their different forms.</p>
          <button class="primary-button" data-page="conjugations">Open conjugations →</button>
        </article>
      </section>`;
  },

  lessonPage() {
    const lesson = this.lessons[this.currentLesson];
    const question = lesson.questions[this.currentQuestion];
    const progress = ((this.currentQuestion + 1) / lesson.questions.length) * 100;

    return `
      <section class="page classroom">
        <button class="text-button" data-page="lessons">← Back to lessons</button>
        <p class="eyebrow">${lesson.level} · LESSON ${this.currentLesson + 1}</p>
        <h1>${lesson.title}</h1>
        <div class="lesson-progress"><div style="width:${progress}%"></div></div>

        <article class="teaching-card">
          <p class="eyebrow">TODAY'S EXPLANATION</p>
          <h2>Let's learn something new.</h2>
          <p>${lesson.teaching}</p>
          <div class="example-list">
            ${lesson.examples.map(example => `
              <div class="example-row">
                <div><strong>${example[0]}</strong><span>${example[1]}</span></div>
                <button class="text-button" data-save-word="${example[0].replace(/"/g, "&quot;")}">+ Save</button>
              </div>`).join("")}
          </div>
        </article>

        <article class="question-card">
          <p class="eyebrow">CHECK YOUR UNDERSTANDING · ${this.currentQuestion + 1} OF ${lesson.questions.length}</p>
          <h2>${question.q}</h2>
          <div class="answer-list">
            ${question.a.map((answer, i) => {
              const correct = i === question.correct;
              const chosen = i === this.selectedAnswer;
              let attributes = "";
              if (this.answered && correct) attributes = 'data-correct="true"';
              if (this.answered && chosen && !correct) attributes = 'data-wrong="true"';
              return `<button class="answer-option" data-answer="${i}" ${attributes} ${this.answered ? "disabled" : ""}>${answer}</button>`;
            }).join("")}
          </div>
          ${this.answered ? `
            <div class="feedback ${this.selectedAnswer === question.correct ? "" : "incorrect"}">
              <h3>${this.selectedAnswer === question.correct ? "¡Muy bien! 🎉" : "Not quite — let's learn from it."}</h3>
              <p>${question.explanation}</p>
              <button class="primary-button" data-next="true">${this.currentQuestion === lesson.questions.length - 1 ? "Finish lesson" : "Continue →"}</button>
            </div>` : ""}
        </article>
      </section>`;
  },

  completionPage() {
    const total = this.lessons[this.currentLesson].questions.length;
    return `
      <section class="completion-page">
        <div class="completion-icon">🎉</div>
        <p class="eyebrow">LESSON COMPLETE</p>
        <h1>¡Excelente trabajo!</h1>
        <p>You finished ${this.lessons[this.currentLesson].title}.</p>
        <h2>${this.score} / ${total} correct answers</h2>
        <button class="primary-button" data-page="lessons">Explore more lessons</button>
        <button class="text-button" data-page="dashboard">Return to dashboard</button>
      </section>`;
  },

  vocabularyPage() {
    const words = this.state.vocabulary;
    return `
      <section class="page">
        <p class="eyebrow">YOUR PERSONAL WORD BANK</p>
        <h1>Vocabulary</h1>
        <p>Save useful Spanish words and expressions while you learn.</p>
        ${words.length ? `
          <div class="saved-words">${words.map(word => `<span class="word-chip">${word}</span>`).join("")}</div>
        ` : '<div class="empty-state">You have not saved any words yet. Open a lesson and press + Save beside an example.</div>'}
        <div class="section-heading"><h2>Explore vocabulary in lessons</h2></div>
        <div class="lesson-grid">
          ${this.lessons.map((lesson, i) => this.lessonCard(lesson, i)).join("")}
        </div>
      </section>`;
  },

  progressPage() {
    const completed = this.state.completedLessons.length;
    const total = this.lessons.length;
    const percent = Math.round((completed / total) * 100);

    return `
      <section class="page">
        <p class="eyebrow">YOUR ACHIEVEMENTS</p>
        <h1>My progress</h1>
        <p>Every lesson and every mistake is part of learning.</p>
        <div class="stats-grid">
          <div class="stat-card"><span>Completed lessons</span><strong>${completed}/${total}</strong></div>
          <div class="stat-card"><span>Correct answers</span><strong>${this.state.totalCorrect}</strong></div>
          <div class="stat-card"><span>Saved words</span><strong>${this.state.vocabulary.length}</strong></div>
        </div>
        <article class="card">
          <h2>Course completion</h2>
          <div class="lesson-progress"><div style="width:${percent}%"></div></div>
          <strong>${percent}% completed</strong>
          <p>Keep going. Your learning path will grow as you complete more lessons.</p>
        </article>
      </section>`;
  }
};

window.Facil = Facil;
Facil.init();
