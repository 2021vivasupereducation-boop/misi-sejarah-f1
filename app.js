const STORAGE_KEY = "misi-sejarah-f1-data-v1";
const GAME_LENGTH = 10;
const QUESTION_SECONDS = 20;

const questions = [
  {
    topic: "Pengenalan Ilmu Sejarah",
    standard: "KSSM F1",
    difficulty: "Easy",
    question: "Apakah maksud sejarah?",
    options: [
      "Cerita rekaan tentang masa depan",
      "Peristiwa yang benar-benar berlaku pada masa lalu",
      "Kajian tentang cuaca",
      "Senarai nama tokoh sahaja",
    ],
    correct: 1,
    explanation: "Sejarah ialah peristiwa yang benar-benar berlaku pada masa lalu dan dikaji berdasarkan sumber.",
  },
  {
    topic: "Pengenalan Ilmu Sejarah",
    standard: "KSSM F1",
    difficulty: "Easy",
    question: "Sumber primer merujuk kepada sumber yang bagaimana?",
    options: [
      "Sumber asal yang belum ditafsir",
      "Buku latihan murid",
      "Cerita yang diubah suai",
      "Pendapat tanpa bukti",
    ],
    correct: 0,
    explanation: "Sumber primer ialah sumber asal seperti artifak, manuskrip, fosil atau dokumen rasmi.",
  },
  {
    topic: "Zaman Air Batu",
    standard: "KSSM F1",
    difficulty: "Medium",
    question: "Apakah kesan pencairan air batu terhadap bumi?",
    options: [
      "Paras laut menurun dengan banyak",
      "Banyak kawasan daratan ditenggelami air",
      "Semua haiwan pupus serta-merta",
      "Manusia berhenti bergerak",
    ],
    correct: 1,
    explanation: "Pencairan air batu menyebabkan paras laut meningkat dan mengubah bentuk muka bumi.",
  },
  {
    topic: "Zaman Prasejarah",
    standard: "KSSM F1",
    difficulty: "Easy",
    question: "Mengapakah manusia prasejarah tinggal berhampiran sungai?",
    options: [
      "Untuk mendapatkan makanan dan air",
      "Untuk membina istana besar",
      "Untuk mengelakkan semua haiwan",
      "Untuk menjalankan perdagangan moden",
    ],
    correct: 0,
    explanation: "Sungai membekalkan air, makanan dan memudahkan kehidupan harian manusia prasejarah.",
  },
  {
    topic: "Zaman Prasejarah",
    standard: "KSSM F1",
    difficulty: "Medium",
    question: "Antara berikut, yang manakah ciri Zaman Neolitik?",
    options: [
      "Hanya memburu dan memungut hasil hutan",
      "Mula bercucuk tanam dan menternak binatang",
      "Mencipta kapal terbang",
      "Menggunakan mesin moden",
    ],
    correct: 1,
    explanation: "Zaman Neolitik menunjukkan perkembangan pertanian, penternakan dan kehidupan menetap.",
  },
  {
    topic: "Tamadun Awal Dunia",
    standard: "KSSM F1",
    difficulty: "Medium",
    question: "Apakah ciri utama kemunculan tamadun awal?",
    options: [
      "Kehidupan berpindah-randah sepanjang masa",
      "Pembentukan bandar, sistem tulisan dan pengkhususan kerja",
      "Tiada pemimpin dan tiada peraturan",
      "Semua masyarakat tinggal di gua sahaja",
    ],
    correct: 1,
    explanation: "Tamadun awal berkembang dengan bandar, tulisan, pemerintahan, agama dan pengkhususan kerja.",
  },
  {
    topic: "Tamadun Awal Dunia",
    standard: "KSSM F1",
    difficulty: "Easy",
    question: "Tamadun Mesopotamia berkembang di kawasan antara sungai yang mana?",
    options: [
      "Sungai Nil dan Sungai Jordan",
      "Sungai Tigris dan Sungai Euphrates",
      "Sungai Indus dan Sungai Ganges",
      "Sungai Mekong dan Sungai Chao Phraya",
    ],
    correct: 1,
    explanation: "Mesopotamia bermaksud tanah di antara dua sungai, iaitu Tigris dan Euphrates.",
  },
  {
    topic: "Tamadun Awal Asia Tenggara",
    standard: "KSSM F1",
    difficulty: "Medium",
    question: "Apakah faktor penting perkembangan kerajaan maritim di Asia Tenggara?",
    options: [
      "Kedudukan strategik di laluan perdagangan laut",
      "Kawasan gurun yang luas",
      "Tiada hubungan dengan pedagang luar",
      "Semua penduduk bekerja sebagai petani sahaja",
    ],
    correct: 0,
    explanation: "Kerajaan maritim berkembang kerana kedudukan strategik, pelabuhan dan aktiviti perdagangan laut.",
  },
  {
    topic: "Tamadun Yunani dan Rom",
    standard: "KSSM F1",
    difficulty: "Medium",
    question: "Apakah sumbangan utama tamadun Rom dalam bidang seni bina?",
    options: [
      "Pembinaan akuaduk dan jalan raya",
      "Penciptaan kertas moden",
      "Penggunaan kompas magnet",
      "Penciptaan tulisan hieroglif",
    ],
    correct: 0,
    explanation: "Rom terkenal dengan pembinaan akuaduk, jalan raya, amfiteater dan bangunan awam.",
  },
  {
    topic: "Tamadun India dan China",
    standard: "KSSM F1",
    difficulty: "Medium",
    question: "Apakah kepentingan sistem tulisan dalam tamadun awal?",
    options: [
      "Merekod pentadbiran, undang-undang dan ilmu",
      "Menghapuskan semua bentuk perdagangan",
      "Menyebabkan masyarakat berhenti belajar",
      "Menjadikan semua pekerjaan sama",
    ],
    correct: 0,
    explanation: "Tulisan membantu masyarakat merekod maklumat, undang-undang, perdagangan dan ilmu pengetahuan.",
  },
  {
    topic: "Tamadun Islam",
    standard: "KSSM F1",
    difficulty: "Easy",
    question: "Apakah antara sumbangan penting tamadun Islam kepada dunia?",
    options: [
      "Perkembangan ilmu perubatan, matematik dan astronomi",
      "Menghalang kegiatan ilmu pengetahuan",
      "Menghapuskan semua sistem pendidikan",
      "Menghentikan perdagangan antarabangsa",
    ],
    correct: 0,
    explanation: "Tamadun Islam memberi sumbangan besar dalam ilmu, perdagangan, seni bina dan pentadbiran.",
  },
  {
    topic: "KBAT",
    standard: "KSSM F1",
    difficulty: "Hard",
    question: "Mengapakah kita perlu mengkaji sejarah?",
    options: [
      "Supaya dapat menghafal tarikh sahaja",
      "Supaya memahami asal usul, mengambil iktibar dan membina jati diri",
      "Supaya tidak perlu belajar subjek lain",
      "Supaya semua peristiwa lama dilupakan",
    ],
    correct: 1,
    explanation: "Sejarah membantu kita memahami perubahan masyarakat, mengambil iktibar dan menghargai negara.",
  },
];

const state = {
  player: null,
  gameQuestions: [],
  currentIndex: 0,
  score: 0,
  xp: 0,
  streak: 0,
  bestStreak: 0,
  answers: [],
  timer: null,
  secondsLeft: QUESTION_SECONDS,
  questionStartedAt: null,
  locked: false,
};

const screens = {
  welcome: document.querySelector("#welcomeScreen"),
  game: document.querySelector("#gameScreen"),
  result: document.querySelector("#resultScreen"),
  teacher: document.querySelector("#teacherScreen"),
};

const els = {
  joinForm: document.querySelector("#joinForm"),
  studentName: document.querySelector("#studentName"),
  className: document.querySelector("#className"),
  questionCounter: document.querySelector("#questionCounter"),
  topicLabel: document.querySelector("#topicLabel"),
  timerLabel: document.querySelector("#timerLabel"),
  questionText: document.querySelector("#questionText"),
  answerGrid: document.querySelector("#answerGrid"),
  feedbackBox: document.querySelector("#feedbackBox"),
  nextQuestionBtn: document.querySelector("#nextQuestionBtn"),
  playerName: document.querySelector("#playerName"),
  playerClass: document.querySelector("#playerClass"),
  currentXp: document.querySelector("#currentXp"),
  currentStreak: document.querySelector("#currentStreak"),
  badgeList: document.querySelector("#badgeList"),
  resultTitle: document.querySelector("#resultTitle"),
  resultSummary: document.querySelector("#resultSummary"),
  finalScore: document.querySelector("#finalScore"),
  finalXp: document.querySelector("#finalXp"),
  finalTotalXp: document.querySelector("#finalTotalXp"),
  reviewList: document.querySelector("#reviewList"),
  previewTotalXp: document.querySelector("#previewTotalXp"),
  previewGames: document.querySelector("#previewGames"),
  welcomeLeaderboard: document.querySelector("#welcomeLeaderboard"),
  metricStudents: document.querySelector("#metricStudents"),
  metricSessions: document.querySelector("#metricSessions"),
  metricAverage: document.querySelector("#metricAverage"),
  metricXp: document.querySelector("#metricXp"),
  studentTable: document.querySelector("#studentTable"),
  sessionTable: document.querySelector("#sessionTable"),
};

function loadData() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || { students: {}, sessions: [] };
  } catch {
    return { students: {}, sessions: [] };
  }
}

function saveData(data) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}

function showScreen(name) {
  Object.values(screens).forEach((screen) => screen.classList.remove("active"));
  screens[name].classList.add("active");
  if (name === "teacher") renderTeacherData();
  if (name === "welcome") renderWelcomeStats();
}

function getStudentId(name, className) {
  return `${name.trim().toLowerCase()}::${className.trim().toLowerCase()}`;
}

function shuffle(items) {
  return [...items].sort(() => Math.random() - 0.5);
}

function startGame(name, className) {
  state.player = {
    id: getStudentId(name, className),
    name: name.trim(),
    className: className.trim(),
  };
  state.gameQuestions = shuffle(questions).slice(0, GAME_LENGTH);
  state.currentIndex = 0;
  state.score = 0;
  state.xp = 0;
  state.streak = 0;
  state.bestStreak = 0;
  state.answers = [];
  state.locked = false;
  els.playerName.textContent = state.player.name;
  els.playerClass.textContent = state.player.className;
  updateHud();
  showScreen("game");
  renderQuestion();
}

function renderQuestion() {
  clearInterval(state.timer);
  state.locked = false;
  state.secondsLeft = QUESTION_SECONDS;
  state.questionStartedAt = Date.now();

  const question = state.gameQuestions[state.currentIndex];
  els.questionCounter.textContent = `Soalan ${state.currentIndex + 1}/${state.gameQuestions.length}`;
  els.topicLabel.textContent = question.topic;
  els.timerLabel.textContent = `${state.secondsLeft}s`;
  els.questionText.textContent = question.question;
  els.feedbackBox.hidden = true;
  els.feedbackBox.classList.remove("bad");
  els.nextQuestionBtn.hidden = true;
  els.answerGrid.innerHTML = "";

  question.options.forEach((option, index) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "answer-button";
    button.innerHTML = `<span class="answer-letter">${String.fromCharCode(65 + index)}</span><span>${option}</span>`;
    button.addEventListener("click", () => selectAnswer(index));
    els.answerGrid.appendChild(button);
  });

  state.timer = setInterval(() => {
    state.secondsLeft -= 1;
    els.timerLabel.textContent = `${state.secondsLeft}s`;
    if (state.secondsLeft <= 0) selectAnswer(null);
  }, 1000);
}

function selectAnswer(selectedIndex) {
  if (state.locked) return;
  state.locked = true;
  clearInterval(state.timer);

  const question = state.gameQuestions[state.currentIndex];
  const isCorrect = selectedIndex === question.correct;
  const timeTaken = Math.round((Date.now() - state.questionStartedAt) / 1000);
  const speedBonus = Math.max(0, QUESTION_SECONDS - timeTaken);
  const earnedXp = isCorrect ? 50 + speedBonus + state.streak * 5 : 5;

  if (isCorrect) {
    state.score += 1;
    state.streak += 1;
    state.bestStreak = Math.max(state.bestStreak, state.streak);
  } else {
    state.streak = 0;
  }
  state.xp += earnedXp;

  state.answers.push({
    question: question.question,
    topic: question.topic,
    selected: selectedIndex === null ? "Timeout" : question.options[selectedIndex],
    correct: question.options[question.correct],
    isCorrect,
    timeTaken,
    xp: earnedXp,
  });

  [...els.answerGrid.children].forEach((button, index) => {
    button.disabled = true;
    if (index === question.correct) button.classList.add("correct");
    if (index === selectedIndex && !isCorrect) button.classList.add("wrong");
  });

  els.feedbackBox.hidden = false;
  els.feedbackBox.classList.toggle("bad", !isCorrect);
  els.feedbackBox.textContent = isCorrect
    ? `Jawapan betul! +${earnedXp} XP. ${question.explanation}`
    : `Belum tepat. Jawapan betul: ${question.options[question.correct]}. ${question.explanation}`;
  els.nextQuestionBtn.hidden = false;
  updateHud();
}

function updateHud() {
  els.currentXp.textContent = state.xp;
  els.currentStreak.textContent = state.streak;
  const badges = [];
  if (state.score >= 3) badges.push(["★", "Sejarawan"]);
  if (state.bestStreak >= 3) badges.push(["🔥", "Streak"]);
  if (state.xp >= 350) badges.push(["🏆", "Hero"]);
  if (badges.length === 0) badges.push(["🧭", "Explorer"]);
  els.badgeList.innerHTML = badges.map(([icon, label]) => `<div class="badge"><span>${icon}</span>${label}</div>`).join("");
}

function nextQuestion() {
  if (state.currentIndex < state.gameQuestions.length - 1) {
    state.currentIndex += 1;
    renderQuestion();
  } else {
    finishGame();
  }
}

function finishGame() {
  clearInterval(state.timer);
  const data = loadData();
  const previous = data.students[state.player.id] || {
    id: state.player.id,
    name: state.player.name,
    className: state.player.className,
    totalXp: 0,
    games: 0,
    bestScore: 0,
  };

  const session = {
    id: crypto.randomUUID ? crypto.randomUUID() : String(Date.now()),
    studentId: state.player.id,
    name: state.player.name,
    className: state.player.className,
    score: state.score,
    total: state.gameQuestions.length,
    accuracy: Math.round((state.score / state.gameQuestions.length) * 100),
    xp: state.xp,
    bestStreak: state.bestStreak,
    answers: state.answers,
    completedAt: new Date().toISOString(),
  };

  data.students[state.player.id] = {
    ...previous,
    name: state.player.name,
    className: state.player.className,
    totalXp: previous.totalXp + state.xp,
    games: previous.games + 1,
    bestScore: Math.max(previous.bestScore, state.score),
  };
  data.sessions.unshift(session);
  saveData(data);

  const totalXp = data.students[state.player.id].totalXp;
  els.resultTitle.textContent = state.score >= 8 ? "Hebat, Sejarah Hero!" : state.score >= 5 ? "Bagus, teruskan misi!" : "Cuba lagi, explorer!";
  els.resultSummary.textContent = `${state.player.name}, kamu jawab ${state.score}/${state.gameQuestions.length} soalan dengan betul. XP kamu akan dikumpul untuk game seterusnya.`;
  els.finalScore.textContent = `${state.score}/${state.gameQuestions.length}`;
  els.finalXp.textContent = state.xp;
  els.finalTotalXp.textContent = totalXp;
  renderReview();
  showScreen("result");
}

function renderReview() {
  const wrongAnswers = state.answers.filter((answer) => !answer.isCorrect);
  if (wrongAnswers.length === 0) {
    els.reviewList.innerHTML = `<div class="review-item"><strong>Perfect!</strong> Semua jawapan betul. Kamu boleh cuba lagi untuk kumpul XP lebih tinggi.</div>`;
    return;
  }
  els.reviewList.innerHTML = wrongAnswers
    .slice(0, 4)
    .map(
      (answer) => `
        <div class="review-item">
          <strong>${answer.topic}</strong><br />
          ${answer.question}<br />
          Jawapan betul: <strong>${answer.correct}</strong>
        </div>
      `,
    )
    .join("");
}

function renderWelcomeStats() {
  const data = loadData();
  const students = Object.values(data.students).sort((a, b) => b.totalXp - a.totalXp);
  const totalXp = students.reduce((sum, student) => sum + student.totalXp, 0);
  els.previewTotalXp.textContent = totalXp;
  els.previewGames.textContent = data.sessions.length;
  els.welcomeLeaderboard.innerHTML = students.length
    ? students.slice(0, 5).map((student) => `<li>${student.name} <strong>${student.totalXp} XP</strong></li>`).join("")
    : `<li class="empty-row">Belum ada pemain.</li>`;
}

function renderTeacherData() {
  const data = loadData();
  const students = Object.values(data.students).sort((a, b) => b.totalXp - a.totalXp);
  const sessions = data.sessions;
  const totalXp = students.reduce((sum, student) => sum + student.totalXp, 0);
  const average = sessions.length
    ? Math.round(sessions.reduce((sum, session) => sum + session.accuracy, 0) / sessions.length)
    : 0;

  els.metricStudents.textContent = students.length;
  els.metricSessions.textContent = sessions.length;
  els.metricAverage.textContent = `${average}%`;
  els.metricXp.textContent = totalXp;

  els.studentTable.innerHTML = students.length
    ? students
        .map(
          (student) => `
            <tr>
              <td>${escapeHtml(student.name)}</td>
              <td>${escapeHtml(student.className)}</td>
              <td>${student.games}</td>
              <td>${student.totalXp}</td>
              <td>${student.bestScore}/${GAME_LENGTH}</td>
            </tr>
          `,
        )
        .join("")
    : `<tr><td class="empty-row" colspan="5">Belum ada data murid.</td></tr>`;

  els.sessionTable.innerHTML = sessions.length
    ? sessions
        .slice(0, 12)
        .map(
          (session) => `
            <tr>
              <td>${new Date(session.completedAt).toLocaleString()}</td>
              <td>${escapeHtml(session.name)}</td>
              <td>${session.score}/${session.total}</td>
              <td>${session.accuracy}%</td>
              <td>${session.xp}</td>
            </tr>
          `,
        )
        .join("")
    : `<tr><td class="empty-row" colspan="5">Belum ada sesi permainan.</td></tr>`;
}

function exportCsv() {
  const data = loadData();
  const rows = [
    ["completed_at", "student_name", "class", "score", "total", "accuracy", "xp", "best_streak"],
    ...data.sessions.map((session) => [
      session.completedAt,
      session.name,
      session.className,
      session.score,
      session.total,
      `${session.accuracy}%`,
      session.xp,
      session.bestStreak,
    ]),
  ];
  const csv = rows.map((row) => row.map((cell) => `"${String(cell).replaceAll('"', '""')}"`).join(",")).join("\n");
  const blob = new Blob([csv], { type: "text/csv;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `misi-sejarah-f1-data-${new Date().toISOString().slice(0, 10)}.csv`;
  link.click();
  URL.revokeObjectURL(url);
}

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (char) => {
    const entities = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;" };
    return entities[char];
  });
}

els.joinForm.addEventListener("submit", (event) => {
  event.preventDefault();
  startGame(els.studentName.value, els.className.value);
});

els.nextQuestionBtn.addEventListener("click", nextQuestion);
document.querySelector("#playAgainBtn").addEventListener("click", () => startGame(state.player.name, state.player.className));
document.querySelector("#backHomeBtn").addEventListener("click", () => showScreen("welcome"));
document.querySelector("#studentModeBtn").addEventListener("click", () => showScreen("welcome"));
document.querySelector("#teacherModeBtn").addEventListener("click", () => showScreen("teacher"));
document.querySelector("#exportCsvBtn").addEventListener("click", exportCsv);
document.querySelector("#clearDataBtn").addEventListener("click", () => {
  if (confirm("Clear all local game data on this browser?")) {
    localStorage.removeItem(STORAGE_KEY);
    renderTeacherData();
    renderWelcomeStats();
  }
});
document.querySelector("#copyLinkBtn").addEventListener("click", async () => {
  const link = location.href.split("#")[0];
  try {
    await navigator.clipboard.writeText(link);
    alert("Link copied. 你可以 send 给学生。");
  } catch {
    prompt("Copy this link:", link);
  }
});

renderWelcomeStats();
