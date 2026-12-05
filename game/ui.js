// ui.js — DOM rendering and input for Context Court. All rules live in engine.js;
// this file only draws the current state and forwards clicks and keys to the engine.
(function () {
  var cases = window.CASES;
  var engine = window.Engine;
  var state = engine.newGame(cases.length);
  var screen = "start"; // "start" | "game" | "verdict"

  function el(id) { return document.getElementById(id); }
  function escapeHtml(text) {
    return text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  }
  function escapeRegExp(text) {
    return text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  }

  // Render the sentence with the nonsense word marked, plus evidence phrases
  // when mode is "clue" (first phrase only, dashed) or "reveal" (all phrases).
  function sentenceHtml(caseFile, mode) {
    var text = caseFile.sentence;
    var marks = []; // { start, end, cls }
    var placeholder = text.indexOf("{word}");
    if (placeholder >= 0) {
      marks.push({ start: placeholder, end: placeholder + 6, cls: "nonsense", label: caseFile.word });
    } else {
      // Inflected form in the sentence, e.g. plim -> plimmed, vostle -> vostled.
      var stem = caseFile.word.replace(/e$/, "");
      var match = new RegExp("\\b" + escapeRegExp(stem) + "[a-z]*\\b").exec(text);
      if (match) marks.push({ start: match.index, end: match.index + match[0].length, cls: "nonsense" });
    }
    var phrases = mode === "reveal" ? caseFile.evidence : mode === "clue" ? caseFile.evidence.slice(0, 1) : [];
    phrases.forEach(function (phrase) {
      var at = text.indexOf(phrase);
      if (at >= 0) marks.push({ start: at, end: at + phrase.length, cls: mode === "reveal" ? "evidence" : "clue" });
    });
    marks.sort(function (a, b) { return a.start - b.start; });
    var html = "", cursor = 0;
    marks.forEach(function (mark) {
      if (mark.start < cursor) return; // never overlap marks
      html += escapeHtml(text.slice(cursor, mark.start));
      html += '<mark class="' + mark.cls + '">' + escapeHtml(mark.label || text.slice(mark.start, mark.end)) + "</mark>";
      cursor = mark.end;
    });
    return html + escapeHtml(text.slice(cursor));
  }

  function hearts(lives) {
    var out = "";
    for (var i = 0; i < engine.START_LIVES; i++) out += i < lives ? "♥" : "♡";
    return out;
  }

  function renderHud() {
    el("hud-case").textContent = screen === "start" ? "–/12" : Math.min(state.index + 1, state.total) + "/" + state.total;
    el("hud-score").textContent = state.score;
    el("hud-streak").textContent = state.streak;
    el("hud-lives").textContent = hearts(state.lives);
    var done = state.results.length;
    el("progress-fill").style.width = (state.total ? (done / state.total) * 100 : 0) + "%";
  }

  function show(name) {
    screen = name;
    el("screen-start").hidden = name !== "start";
    el("screen-game").hidden = name !== "game";
    el("screen-verdict").hidden = name !== "verdict";
    renderHud();
  }

  function renderCase() {
    var caseFile = cases[state.index];
    el("case-label").textContent = "Case " + (state.index + 1) + " of " + state.total;
    el("case-pos").textContent = caseFile.pos;
    el("case-word").textContent = caseFile.word;
    el("case-sentence").innerHTML = sentenceHtml(caseFile, state.hintUsed ? "clue" : "none");
    var box = el("options");
    box.innerHTML = "";
    caseFile.options.forEach(function (option, i) {
      var button = document.createElement("button");
      button.className = "option";
      button.innerHTML = '<span class="key">' + (i + 1) + "</span><span>" + escapeHtml(option) + '</span><span class="verdict-mark"></span>';
      button.addEventListener("click", function () { pick(i); });
      box.appendChild(button);
    });
    var feedback = el("feedback");
    feedback.className = "feedback";
    el("feedback-title").textContent = "Choose the meaning the evidence proves.";
    el("feedback-text").textContent = "Click a card or press 1–4. A hint costs " + engine.HINT_COST + " points.";
    var hint = el("btn-hint");
    hint.disabled = false;
    hint.textContent = "Highlight a clue (−" + engine.HINT_COST + ")";
    el("btn-next").hidden = true;
    renderHud();
  }

  function pick(i) {
    var caseFile = cases[state.index];
    var verdict = engine.answer(state, caseFile, i);
    if (!verdict) return;
    el("case-sentence").innerHTML = sentenceHtml(caseFile, "reveal");
    var buttons = el("options").children;
    for (var j = 0; j < buttons.length; j++) {
      buttons[j].disabled = true;
      if (j === caseFile.answer) {
        buttons[j].classList.add("is-correct");
        buttons[j].querySelector(".verdict-mark").textContent = "✓";
      } else if (j === i) {
        buttons[j].classList.add("is-wrong");
        buttons[j].querySelector(".verdict-mark").textContent = "✗";
      } else {
        buttons[j].classList.add("is-dim");
      }
    }
    var feedback = el("feedback");
    feedback.className = "feedback " + (verdict.correct ? "good" : "bad");
    el("feedback-title").textContent = verdict.correct
      ? "✓ Sustained! +" + verdict.points + " points" + (state.streak > 1 ? " — streak of " + state.streak : "")
      : "✗ Overruled. “" + caseFile.word + "” means " + caseFile.meaning + ".";
    el("feedback-text").textContent = "Evidence: " + caseFile.why;
    el("btn-hint").disabled = true;
    var next = el("btn-next");
    next.hidden = false;
    next.textContent = state.lives <= 0 || state.index >= state.total - 1 ? "Hear the final verdict →" : "Next case →";
    next.focus();
    renderHud();
  }

  function renderVerdict() {
    var g = engine.grade(state);
    el("verdict-grade").textContent = g.letter;
    el("verdict-title").textContent = g.title;
    el("stat-score").textContent = state.score;
    el("stat-correct").textContent = state.correct + "/" + state.total;
    el("stat-streak").textContent = state.bestStreak;
    el("stat-lives").textContent = hearts(state.lives);
    var list = el("recap-list");
    list.innerHTML = "";
    cases.forEach(function (caseFile, i) {
      var item = document.createElement("li");
      var mark, cls;
      if (i < state.results.length) {
        mark = state.results[i] ? "✓" : "✗";
        cls = state.results[i] ? "ok" : "no";
      } else {
        mark = "–";
        cls = "missed";
      }
      item.innerHTML = '<span class="r-word">' + escapeHtml(caseFile.word) + "</span><span>" +
        escapeHtml(caseFile.meaning) + '</span><span class="r-mark ' + cls + '">' + mark + "</span>";
      list.appendChild(item);
    });
    show("verdict");
  }

  function startGame() {
    state = engine.newGame(cases.length);
    show("game");
    renderCase();
  }

  el("btn-start").addEventListener("click", startGame);
  el("btn-again").addEventListener("click", startGame);
  el("btn-hint").addEventListener("click", function () {
    if (!engine.buyHint(state)) return;
    el("case-sentence").innerHTML = sentenceHtml(cases[state.index], "clue");
    var hint = el("btn-hint");
    hint.disabled = true;
    hint.textContent = "Clue highlighted (−" + engine.HINT_COST + ")";
    renderHud();
  });
  el("btn-next").addEventListener("click", function () {
    if (engine.advance(state)) renderVerdict();
    else renderCase();
  });

  document.addEventListener("keydown", function (event) {
    if (screen === "start" && (event.key === "Enter" || event.key === " ")) {
      event.preventDefault(); startGame();
    } else if (screen === "verdict" && (event.key === "r" || event.key === "R" || event.key === "Enter")) {
      startGame();
    } else if (screen === "game") {
      if (!state.answered && event.key >= "1" && event.key <= "4") pick(Number(event.key) - 1);
      else if (!state.answered && (event.key === "h" || event.key === "H")) el("btn-hint").click();
      else if (state.answered && event.key === "Enter" && document.activeElement !== el("btn-next")) el("btn-next").click();
    }
  });

  show("start");
})();
