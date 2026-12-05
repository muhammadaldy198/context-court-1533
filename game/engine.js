// engine.js — pure game rules for Context Court: state, scoring, lives, hints, grades.
// No DOM access here; ui.js renders whatever this engine decides.
window.Engine = (function () {
  var BASE_POINTS = 100;      // points for a correct verdict
  var STREAK_STEP = 20;       // extra points per link in the current streak
  var HINT_COST = 15;         // points charged for highlighting one evidence clue
  var START_LIVES = 3;
  // Three wrong verdicts adjourn the court, so every guess has to earn its keep.

  function newGame(totalCases) {
    return {
      total: totalCases,
      index: 0,               // current case, 0-based
      score: 0,
      streak: 0,
      bestStreak: 0,
      lives: START_LIVES,
      correct: 0,
      answered: false,        // current case already judged?
      hintUsed: false,        // hint already bought on this case?
      results: [],            // true / false per answered case, in order
      over: false
    };
  }

  // Buy a hint on the current case. Returns true if the hint was granted.
  function buyHint(state) {
    if (state.over || state.answered || state.hintUsed) return false;
    state.hintUsed = true;
    state.score = Math.max(0, state.score - HINT_COST);
    return true;
  }

  // Judge a pick. Returns { correct, points } — points includes the streak bonus.
  function answer(state, caseFile, pick) {
    if (state.over || state.answered) return null;
    state.answered = true;
    var correct = pick === caseFile.answer;
    var points = 0;
    if (correct) {
      points = BASE_POINTS + STREAK_STEP * state.streak;
      state.score += points;
      state.streak += 1;
      state.bestStreak = Math.max(state.bestStreak, state.streak);
      state.correct += 1;
    } else {
      state.streak = 0;
      state.lives -= 1;
    }
    state.results.push(correct);
    return { correct: correct, points: points };
  }

  // Move to the next case, or adjourn the court when cases or lives run out.
  function advance(state) {
    if (state.lives <= 0 || state.index >= state.total - 1) {
      state.over = true;
    } else {
      state.index += 1;
      state.answered = false;
      state.hintUsed = false;
    }
    return state.over;
  }

  // Final grade from the share of cases judged correctly.
  function grade(state) {
    var share = state.total === 0 ? 0 : state.correct / state.total;
    if (share >= 11 / 12) return { letter: "S", title: "Chief Justice of Context" };
    if (share >= 9 / 12) return { letter: "A", title: "Senior Judge of Evidence" };
    if (share >= 7 / 12) return { letter: "B", title: "Trusted Court Reader" };
    if (share >= 5 / 12) return { letter: "C", title: "Junior Clerk of Clues" };
    return { letter: "D", title: "The Dictionary Wins This Round" };
  }

  return {
    BASE_POINTS: BASE_POINTS,
    STREAK_STEP: STREAK_STEP,
    HINT_COST: HINT_COST,
    START_LIVES: START_LIVES,
    newGame: newGame,
    buyHint: buyHint,
    answer: answer,
    advance: advance,
    grade: grade
  };
})();
