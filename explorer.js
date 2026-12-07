/* Course-backed Mexican Spanish reference. Search and practice stay on device. */
(() => {
  "use strict";

  const key = text => String(text ?? "").normalize("NFC").toLocaleLowerCase("es-MX")
    .trim().replace(/[¿¡.,;:!?…]+/g, " ").replace(/[“”‘’]/g, "'").replace(/\s+/g, " ").trim();
  // Accent-insensitive discovery only; never use it for grading or audio lookup. Preserve ñ.
  const loose = text => key(text).normalize("NFD").replace(/[\u0301\u0308]/g, "").normalize("NFC");
  const rankMatch = (spanish, english, target) => {
    const bare = spanish.replace(/^(el|la|los|las|un|una) /, "");
    const englishParts = english.split(/\s*[\/;]\s*/).map(v=>v.replace(/^to /, "").trim());
    return spanish === target || english === target ? 0 : bare === target || englishParts.includes(target) ? 1 : spanish.startsWith(target + " ") || english.startsWith(target + " ") ? 2 : (" " + spanish + " ").includes(" " + target + " ") || (" " + english + " ").includes(" " + target + " ") ? 3 : -1;
  };
  const queryLimit = 200;
  const storageKey = "facil-explorer-v1";
  const subjects = ["Yo", "Tú", "Él / Ella / Usted", "Nosotros / Nosotras", "Ellos / Ellas / Ustedes"];

  function create({ e, vocabulary, wordObject, render, addWord, savedWord, speak, stopAudio = () => {} }) {
    const study = window.FacilStudy;
    const conjugations = window.FacilConjugations;
    const passages = window.FacilImmersionData?.passages || [];
    const entries = new Map();
    const verbs = new Map((conjugations?.verbs || []).map(verb => [verb.infinitive, verb]));
    const add = (word, meaning, item = {}) => {
      if (!word || !meaning) return;
      const id = word + "\n" + meaning;
      if (!entries.has(id)) entries.set(id, { word, meaning, ...item });
    };
    for (const row of vocabulary) {
      const item = wordObject(row);
      add(item.word, item.meaning, item);
      add(item.example, item.translation, { category: "Course example", level: item.level });
    }
    for (const passage of passages) {
      passage.lines.forEach((line, index) => add(line, passage.translations[index], {
        category: "Immersion", level: passage.level
      }));
    }
    for (const verb of verbs.values()) add(verb.infinitive, verb.meaning, { category: "Verb" });

    let recent = [], favorites = [], query = "", results = [], selected = null, sentence = "";
    try {
      const stored = JSON.parse(localStorage.getItem(storageKey) || "{}");
      if (Array.isArray(stored.recent)) recent = stored.recent.filter(value => typeof value === "string" && value.length <= queryLimit).slice(0, 15);
      if (Array.isArray(stored.favorites)) favorites = stored.favorites.filter(id => entries.has(id)).slice(0, 50);
    } catch {}

    function save() {
      try { localStorage.setItem(storageKey, JSON.stringify({ recent, favorites })); } catch {}
    }

    function search(value, breakDown = false) {
      query = value.trim().slice(0, queryLimit);
      const target = key(query);
      results = [];
      selected = null;
      sentence = "";
      if (!target) return;
      recent = [query, ...recent.filter(value => key(value) !== target)].slice(0, 15);
      save();
      const matches = [];
      for (const [id, item] of entries) {
        const spanish = key(item.word), english = key(item.meaning);
        const exact = rankMatch(spanish, english, target);
        const fallback = exact < 0 ? rankMatch(loose(spanish), loose(english), loose(target)) : -1;
        const rank = exact >= 0 ? exact : fallback >= 0 ? fallback + 4 : -1;
        if (rank >= 0) matches.push({ id, rank });
      }
      results = matches.sort((a, b) => a.rank - b.rank).slice(0, 12).map(match => match.id);
      selected = results[0] || null;
      if (breakDown) sentence = query;
    }

    function verbForms(word) {
      const verb = verbs.get(key(word));
      if (!verb) return "";
      return `<details><summary>Conjugations</summary>${conjugations.tenseData.map(([tense]) => {
        const title = conjugations.tenseData.find(item => item[0] === tense)[1];
        const forms = conjugations.forms(verb, tense);
        return `<h3>${e(title)}</h3><dl>${subjects.map((subject, index) => `<dt>${e(subject)}</dt><dd lang="es-MX">${e(forms[index])}</dd>`).join("")}</dl>`;
      }).join("")}<button type="button" class="secondary-button" data-page="conjugations">Open conjugation practice</button></details>`;
    }

    function entryButton(id, action) {
      const item = entries.get(id);
      return `<button type="button" class="secondary-button" data-action="${action}" data-value="${e(encodeURIComponent(id))}"><span lang="es-MX">${e(item.word)}</span> · ${e(item.meaning)}</button>`;
    }

    function detail() {
      const item = entries.get(selected);
      if (!item) return "";
      const favorite = favorites.includes(selected);
      return `<article class="card">
        <h2 lang="es-MX">${e(item.word)}</h2>
        <p>${e(item.meaning)}</p>
        <p class="muted">${e([item.category, item.grammar].filter(Boolean).join(" · "))}</p>
        ${item.collocation ? `<p lang="es-MX">${e(item.collocation)}</p>` : ""}
        ${study.panel(item.word, e, { action: "explorer-audio", label: "Words and grammar", open: true, showWords: true })}
        ${item.example ? `<h3>Example</h3>${study.phrase(item.example, e, { action: "explorer-audio" })}<p>${e(item.translation)}</p>` : ""}
        ${verbForms(item.word)}
        <div class="hero-actions">
          <button type="button" class="secondary-button" data-action="explorer-favorite" aria-pressed="${favorite}">${favorite ? "Remove favorite" : "Add favorite"}</button>
          ${savedWord(item.word) ? '<button type="button" class="text-button" data-page="review">Open spaced review</button>' : '<button type="button" class="secondary-button" data-action="explorer-review">Save for spaced review</button>'}
        </div></article>`;
    }

    function page() {
      return `<section class="page"><h1>Fácil Explorer</h1>
        <p>Look up Mexican Spanish words, phrases, and sentences from the course. Search in Spanish or English, or enter a Spanish sentence to see its words and expressions.</p>
        <form id="facil-explorer-search" class="card">
          <label for="explorer-query">Search course Spanish or English</label>
          <input type="search" id="explorer-query" name="query" value="${e(query)}" maxlength="${queryLimit}" required placeholder="Try antojo or The apple is red">
          <button class="primary-button" type="submit">Search</button>
          <button class="secondary-button" type="submit" value="sentence">Break down Spanish</button>
        </form>
        <div id="facil-lesson-audio" class="lesson-voice-status" hidden></div>
        <p role="status" id="explorer-status" tabindex="-1">${query ? results.length ? `${results.length} course matches` : sentence ? "Showing a word-by-word breakdown from the course glossary." : "No match in the course library. Try a shorter phrase or a word such as antojo." : ""}</p>
        ${results.length ? `<div class="hero-actions" aria-label="Matches">${results.map(id => entryButton(id, "explorer-select")).join("")}</div>` : ""}
        ${sentence ? `<article class="card"><h2>Spanish sentence breakdown</h2>${study.panel(sentence, e, { action: "explorer-audio", label: "Words and expressions", open: true, showWords: true })}</article>` : ""}
        ${detail()}
        ${favorites.length ? `<h2>Favorites</h2><div class="hero-actions">${favorites.map(id => entryButton(id, "explorer-select")).join("")}</div>` : ""}
        ${recent.length ? `<h2>Recent searches</h2><div class="hero-actions">${recent.map(value => `<button type="button" class="text-button" data-action="explorer-recent" data-value="${e(value)}">${e(value)}</button>`).join("")}<button type="button" class="text-button" data-action="explorer-clear">Clear history</button></div>` : ""}
      </section>`;
    }

    function showSearch(value, breakDown = false) {
      stopAudio();search(value, breakDown);
      render();
      document.querySelector("#explorer-status")?.focus();
    }

    function handle(action, data) {
      const item = entries.get(selected);
      if (action === "explorer-audio") speak(data.text);
      else if (action === "explorer-recent") showSearch(data.value);
      else if (action === "explorer-clear") { recent = []; save(); render(); }
      else if (action === "explorer-select") {
        let id;try { id = decodeURIComponent(data.value); } catch { return; }
        if (entries.has(id)) { stopAudio();selected = id; render(); }
      } else if (action === "explorer-favorite" && item) {
        favorites = favorites.includes(selected) ? favorites.filter(id => id !== selected) : [selected, ...favorites].slice(0, 50);
        save();
        render();
        document.querySelector('[data-action="explorer-favorite"]')?.focus();
      } else if (action === "explorer-review" && item) {
        addWord({ ...item, category: item.category || "Explorer", level: item.level || "A1" });
      }
    }

    return { page, handle, showSearch, exportData: () => ({recent: recent.slice(),favorites:favorites.slice()}) };
  }

  window.FacilExplorer = { create, key, loose, rankMatch };
})();
