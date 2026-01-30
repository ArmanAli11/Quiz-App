/**
 * Dynamic Quiz - Main application logic
 * Handles: categories, difficulty, timer per question, result analysis (charts, accuracy, time spent)
 */

(function () {
  const welcomeScreen = document.getElementById('welcome-screen');
  const quizScreen = document.getElementById('quiz-screen');
  const resultsScreen = document.getElementById('results-screen');
  const quizSetup = document.getElementById('quiz-setup');
  const categorySelect = document.getElementById('category');
  const difficultySelect = document.getElementById('difficulty');
  const timerSecondsInput = document.getElementById('timer-seconds');
  const startQuizBtn = document.getElementById('start-quiz-btn');
  const questionCounter = document.getElementById('question-counter');
  const timerDisplay = document.getElementById('timer-display');
  const questionText = document.getElementById('question-text');
  const optionsList = document.getElementById('options-list');
  const nextQuestionBtn = document.getElementById('next-question-btn');
  const quizCategoryBadge = document.getElementById('quiz-category-badge');
  const quizDifficultyBadge = document.getElementById('quiz-difficulty-badge');
  const resultScore = document.getElementById('result-score');
  const resultAccuracy = document.getElementById('result-accuracy');
  const resultTime = document.getElementById('result-time');
  const resultBreakdown = document.getElementById('result-breakdown');
  const retryBtn = document.getElementById('retry-btn');

  let state = {
    category: null,
    difficulty: null,
    timerSeconds: 15,
    questions: [],
    currentIndex: 0,
    answers: [],       // { chosenIndex, correct, timeSpent }
    timerInterval: null,
    timeLeft: 0,
    questionStartTime: 0,
  };

  function showScreen(screenId) {
    [welcomeScreen, quizScreen, resultsScreen].forEach(s => s.classList.remove('active'));
    document.getElementById(screenId).classList.add('active');
  }

  function getQuestions() {
    const cat = state.category;
    const diff = state.difficulty;
    if (!QUESTIONS[cat] || !QUESTIONS[cat][diff]) return [];
    return [...QUESTIONS[cat][diff]];
  }

  function shuffleArray(arr) {
    const a = [...arr];
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function startTimer() {
    state.timeLeft = state.timerSeconds;
    timerDisplay.textContent = state.timeLeft;
    timerDisplay.classList.remove('warning', 'danger');
    if (state.timeLeft <= 5) timerDisplay.classList.add('danger');
    else if (state.timeLeft <= 10) timerDisplay.classList.add('warning');

    if (state.timerInterval) clearInterval(state.timerInterval);
    state.timerInterval = setInterval(() => {
      state.timeLeft--;
      timerDisplay.textContent = Math.max(0, state.timeLeft);
      if (state.timeLeft <= 5) {
        timerDisplay.classList.remove('warning');
        timerDisplay.classList.add('danger');
      } else if (state.timeLeft <= 10) timerDisplay.classList.add('warning');
      if (state.timeLeft <= 0) {
        clearInterval(state.timerInterval);
        state.timerInterval = null;
        autoSubmitQuestion();
      }
    }, 1000);
  }

  function stopTimer() {
    if (state.timerInterval) {
      clearInterval(state.timerInterval);
      state.timerInterval = null;
    }
  }

  function autoSubmitQuestion() {
    const question = state.questions[state.currentIndex];
    const chosen = -1; // timeout = no selection
    const correct = false;
    const timeSpent = state.timerSeconds - state.timeLeft;
    state.answers.push({ chosenIndex: chosen, correct, timeSpent });
    disableOptions();
    nextQuestionBtn.disabled = false;
    if (state.currentIndex >= state.questions.length - 1) {
      nextQuestionBtn.textContent = 'See Results';
    }
  }

  function disableOptions() {
    optionsList.querySelectorAll('button').forEach(b => b.setAttribute('disabled', ''));
  }

  function renderQuestion() {
    const q = state.questions[state.currentIndex];
    if (!q) return;
    state.questionStartTime = Date.now();
    questionText.textContent = q.question;
    questionCounter.textContent = `Question ${state.currentIndex + 1} of ${state.questions.length}`;
    optionsList.innerHTML = '';
    q.options.forEach((opt, i) => {
      const li = document.createElement('li');
      li.className = 'option-item';
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.setAttribute('data-index', i);
      btn.textContent = opt;
      btn.addEventListener('click', () => selectOption(i));
      li.appendChild(btn);
      optionsList.appendChild(li);
    });
    nextQuestionBtn.disabled = true;
    nextQuestionBtn.textContent = state.currentIndex < state.questions.length - 1 ? 'Next' : 'See Results';
    startTimer();
  }

  function selectOption(chosenIndex) {
    stopTimer();
    const q = state.questions[state.currentIndex];
    const correct = chosenIndex === q.correctIndex;
    const timeSpent = state.timerSeconds - state.timeLeft;
    state.answers.push({ chosenIndex: chosenIndex, correct, timeSpent });

    optionsList.querySelectorAll('button').forEach((btn, i) => {
      btn.disabled = true;
      if (i === q.correctIndex) btn.classList.add('correct');
      if (i === chosenIndex && !correct) btn.classList.add('incorrect');
    });
    nextQuestionBtn.disabled = false;
    if (state.currentIndex >= state.questions.length - 1) {
      nextQuestionBtn.textContent = 'See Results';
    }
  }

  function showResults() {
    stopTimer();
    const total = state.answers.length;
    const correctCount = state.answers.filter(a => a.correct).length;
    const totalTime = state.answers.reduce((s, a) => s + a.timeSpent, 0);
    const accuracy = total ? Math.round((correctCount / total) * 100) : 0;

    resultScore.textContent = `${correctCount}/${total}`;
    resultAccuracy.textContent = `${accuracy}%`;
    resultTime.textContent = `${totalTime}s`;

    resultBreakdown.innerHTML = '';
    state.questions.forEach((q, i) => {
      const ans = state.answers[i];
      const li = document.createElement('li');
      const icon = document.createElement('span');
      icon.className = 'q-result-icon ' + (ans && ans.correct ? 'correct' : 'incorrect');
      li.appendChild(icon);
      li.appendChild(document.createTextNode(`Q${i + 1}: ${ans && ans.correct ? 'Correct' : 'Incorrect'} ${ans ? `(${ans.timeSpent}s)` : ''}`));
      resultBreakdown.appendChild(li);
    });

    drawCharts(correctCount, total - correctCount, state.answers.map(a => a ? a.timeSpent : 0));
    showScreen('results-screen');
  }

  function drawCharts(correctCount, incorrectCount, timePerQuestion) {
    const accuracyCtx = document.getElementById('accuracy-chart').getContext('2d');
    const timeCtx = document.getElementById('time-chart').getContext('2d');

    if (window.accuracyChart) window.accuracyChart.destroy();
    if (window.timeChart) window.timeChart.destroy();

    window.accuracyChart = new Chart(accuracyCtx, {
      type: 'doughnut',
      data: {
        labels: ['Correct', 'Incorrect'],
        datasets: [{
          data: [correctCount, incorrectCount],
          backgroundColor: ['#22c55e', '#ef4444'],
          borderWidth: 0,
        }],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: { legend: { position: 'bottom' } },
      },
    });

    window.timeChart = new Chart(timeCtx, {
      type: 'bar',
      data: {
        labels: timePerQuestion.map((_, i) => `Q${i + 1}`),
        datasets: [{
          label: 'Seconds',
          data: timePerQuestion,
          backgroundColor: 'rgba(124, 92, 255, 0.7)',
          borderColor: '#7c5cff',
          borderWidth: 1,
        }],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        scales: {
          y: { beginAtZero: true, title: { display: true, text: 'Seconds' } },
        },
        plugins: { legend: { display: false } },
      },
    });
  }

  quizSetup.addEventListener('submit', (e) => {
    e.preventDefault();
    state.category = categorySelect.value;
    state.difficulty = difficultySelect.value;
    state.timerSeconds = parseInt(timerSecondsInput.value, 10) || 15;
    state.questions = shuffleArray(getQuestions());
    state.currentIndex = 0;
    state.answers = [];
    if (state.questions.length === 0) {
      alert('No questions for this category/difficulty.');
      return;
    }
    quizCategoryBadge.textContent = state.category;
    quizDifficultyBadge.textContent = state.difficulty;
    showScreen('quiz-screen');
    renderQuestion();
  });

  nextQuestionBtn.addEventListener('click', () => {
    state.currentIndex++;
    if (state.currentIndex >= state.questions.length) {
      showResults();
      return;
    }
    renderQuestion();
  });

  retryBtn.addEventListener('click', () => {
    showScreen('welcome-screen');
  });
})();
