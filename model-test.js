/* ============================================================
   WebDev Prep — Model Test Page Logic
   ============================================================ */

let allMcqs = [];

// ─── Model Test State ────────────────────────────────────────
const STORAGE_KEY = "webdev_mt_leaderboard";
const MT_QUESTION_COUNT = 30;
const MT_TIME_LIMIT = 900;

const mtState = {
    questions: [],
    answers: {},
    currentQ: 0,
    timeLeft: MT_TIME_LIMIT,
    timerId: null,
    name: "",
    mobile: "",
    score: 0,
    rank: 0,
    submitted: false
};

// ─── Screen Navigation ──────────────────────────────────────
function showMtScreen(id) {
    $$(".mt-screen").forEach(s => s.style.display = "none");
    const el = $(id);
    if (el) el.style.display = "block";
}

function showMtEntry() {
    stopTimer();
    resetMtState();
    showMtScreen("#mtEntry");
}

function showMtRegister() {
    showMtScreen("#mtRegister");
    const nameEl = $("#mtName");
    const mobEl = $("#mtMobile");
    if (nameEl) nameEl.value = "";
    if (mobEl) mobEl.value = "";
    if (nameEl) nameEl.focus();
}

function resetMtState() {
    mtState.questions = [];
    mtState.answers = {};
    mtState.currentQ = 0;
    mtState.timeLeft = MT_TIME_LIMIT;
    mtState.score = 0;
    mtState.rank = 0;
    mtState.submitted = false;
    stopTimer();
}

// ─── Exam Logic ──────────────────────────────────────────────
function startExam() {
    const name = $("#mtName").value.trim();
    const mobile = $("#mtMobile").value.trim();
    if (!name) { alert("Please enter your name."); return; }
    if (!mobile) { alert("Please enter your mobile number."); return; }

    mtState.name = name;
    mtState.mobile = mobile;

    const pool = allMcqs.length > 0 ? allMcqs : [];
    const shuffled = [...pool].sort(() => Math.random() - 0.5);
    mtState.questions = shuffled.slice(0, MT_QUESTION_COUNT);
    mtState.answers = {};
    mtState.currentQ = 0;
    mtState.timeLeft = MT_TIME_LIMIT;
    mtState.submitted = false;

    showMtScreen("#mtExam");
    renderMtNav();
    renderMtQuestion(0);
    startTimer();
}

function renderMtNav() {
    const container = $("#mtNavPills");
    if (!container) return;
    container.innerHTML = "";
    for (let i = 0; i < mtState.questions.length; i++) {
        const pill = document.createElement("button");
        pill.className = "mt-nav-pill";
        if (i === mtState.currentQ) pill.classList.add("active");
        if (mtState.answers[i] !== undefined) pill.classList.add("answered");
        pill.textContent = i + 1;
        pill.addEventListener("click", () => {
            mtState.currentQ = i;
            renderMtNav();
            renderMtQuestion(i);
        });
        container.appendChild(pill);
    }
    updateAnsweredCount();
}

function renderMtQuestion(idx) {
    const area = $("#mtQuestionArea");
    if (!area) return;
    const q = mtState.questions[idx];
    if (!q) return;

    const topicClass = topicColors[q.topic] || "basics";
    const selected = mtState.answers[idx];

    const optsHtml = q.options.map((opt, oi) => {
        const label = String.fromCharCode(65 + oi);
        const sel = selected === oi ? " selected" : "";
        return `<div class="mt-option${sel}" data-opt-index="${oi}" onclick="mtSelectAnswer(${idx}, ${oi})">
            <span class="mt-opt-label">${label}</span>
            <span class="mt-opt-text">${escHtml(opt)}</span>
        </div>`;
    }).join("");

    area.innerHTML = `
        <span class="badge badge-${topicClass} mt-q-topic">${q.topic} · ${q.level}</span>
        <div class="mt-q-text">Q${idx + 1}. ${escHtml(q.question)}</div>
        <div class="mt-options">${optsHtml}</div>`;

    renderMtNav();
    updateSubmitBtn();
}

function mtSelectAnswer(qIdx, optIdx) {
    if (mtState.submitted) return;
    mtState.answers[qIdx] = optIdx;
    renderMtQuestion(qIdx);
}

function mtPrevQuestion() {
    if (mtState.currentQ > 0) {
        mtState.currentQ--;
        renderMtNav();
        renderMtQuestion(mtState.currentQ);
    }
}

function mtNextQuestion() {
    if (mtState.currentQ < mtState.questions.length - 1) {
        mtState.currentQ++;
        renderMtNav();
        renderMtQuestion(mtState.currentQ);
    }
}

function updateAnsweredCount() {
    const el = $("#mtAnsweredCount");
    if (!el) return;
    const count = Object.keys(mtState.answers).length;
    el.textContent = count;
}

function updateSubmitBtn() {
    const btn = $("#mtSubmitBtn");
    if (!btn) return;
    const count = Object.keys(mtState.answers).length;
    const total = mtState.questions.length;
    btn.disabled = count < total;
    btn.textContent = count < total
        ? `Submit (${count}/${total})`
        : `Submit Test ✓`;
}

// ─── Timer ───────────────────────────────────────────────────
function startTimer() {
    stopTimer();
    mtState.timeLeft = MT_TIME_LIMIT;
    updateTimerDisplay();
    mtState.timerId = setInterval(() => {
        mtState.timeLeft--;
        updateTimerDisplay();
        if (mtState.timeLeft <= 0) {
            clearInterval(mtState.timerId);
            mtState.timerId = null;
            autoSubmitExam();
        }
    }, 1000);
}

function stopTimer() {
    if (mtState.timerId) {
        clearInterval(mtState.timerId);
        mtState.timerId = null;
    }
}

function updateTimerDisplay() {
    const el = $("#mtTimerDisplay");
    if (!el) return;
    const mins = Math.floor(mtState.timeLeft / 60);
    const secs = mtState.timeLeft % 60;
    el.textContent = `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;

    const timerEl = $("#mtTimer");
    if (timerEl) timerEl.classList.toggle("warning", mtState.timeLeft <= 60);
}

function autoSubmitExam() {
    if (mtState.submitted) return;
    submitExam();
}

// ─── Submission & Results ────────────────────────────────────
function submitExam() {
    if (mtState.submitted) return;
    const count = Object.keys(mtState.answers).length;
    const total = mtState.questions.length;
    if (count < total) {
        alert(`Please answer all questions before submitting. (${count}/${total} answered)`);
        return;
    }

    mtState.submitted = true;
    stopTimer();
    calculateScore();
    saveToLeaderboard();
    showMtResults();
}

function calculateScore() {
    let score = 0;
    mtState.questions.forEach((q, i) => {
        if (mtState.answers[i] === q.answerIndex) score++;
    });
    mtState.score = score;
}

function showMtResults() {
    const score = mtState.score;
    const total = mtState.questions.length;
    const percent = Math.round((score / total) * 100);

    const icon = $("#mtResultIcon");
    if (icon) {
        if (percent >= 80) icon.textContent = "🏆";
        else if (percent >= 60) icon.textContent = "🎉";
        else if (percent >= 40) icon.textContent = "👍";
        else icon.textContent = "📚";
    }

    const scoreEl = $("#mtResultScore");
    if (scoreEl) scoreEl.textContent = `${score} / ${total}`;

    const percentEl = $("#mtResultPercent");
    if (percentEl) percentEl.textContent = `${percent}%`;

    const rankEl = $("#mtResultRank");
    if (rankEl) rankEl.textContent = mtState.rank > 0 ? `#${mtState.rank}` : "-";

    const review = $("#mtResultReview");
    if (review) {
        review.innerHTML = "";
        mtState.questions.forEach((q, i) => {
            const userAns = mtState.answers[i];
            const correct = userAns === q.answerIndex;
            const div = document.createElement("div");
            div.className = `mt-result-q ${correct ? "correct" : "wrong"}`;
            const correctLetter = String.fromCharCode(65 + q.answerIndex);
            const userLetter = userAns !== undefined ? String.fromCharCode(65 + userAns) : "-";
            div.innerHTML = `
                <div class="mt-result-q-text">Q${i + 1}: ${escHtml(q.question)}</div>
                <div class="mt-result-q-answer">
                    ${correct ? "✅ Correct" : `❌ Your answer: ${userLetter} | Correct: ${correctLetter}`}
                </div>`;
            review.appendChild(div);
        });
    }

    showMtScreen("#mtResult");
}

// ─── Leaderboard ─────────────────────────────────────────────
function saveToLeaderboard() {
    const leaderboard = loadLeaderboard();
    leaderboard.push({
        name: mtState.name,
        mobile: mtState.mobile.slice(-4),
        score: mtState.score,
        total: mtState.questions.length,
        date: new Date().toLocaleDateString()
    });
    leaderboard.sort((a, b) => b.score - a.score);
    const rank = leaderboard.findIndex(e => e.name === mtState.name && e.score === mtState.score);
    mtState.rank = rank + 1;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(leaderboard.slice(0, 100)));
}

function loadLeaderboard() {
    try {
        const data = localStorage.getItem(STORAGE_KEY);
        return data ? JSON.parse(data) : [];
    } catch { return []; }
}

function showMtLeaderboard() {
    showMtScreen("#mtLeaderboard");
    renderLeaderboard();
}

function renderLeaderboard() {
    const body = $("#mtLeaderboardBody");
    if (!body) return;
    const data = loadLeaderboard();
    body.innerHTML = "";

    if (data.length === 0) {
        body.innerHTML = `<tr><td colspan="4" class="mt-empty">No leaderboard entries yet. Be the first!</td></tr>`;
        return;
    }

    data.slice(0, 50).forEach((entry, i) => {
        const tr = document.createElement("tr");
        const rankClass = i < 3 ? `rank-${i + 1}` : "";
        const isCurrent = entry.name === mtState.name && entry.score === mtState.score && !mtState.submitted === false;
        tr.className = `${rankClass} ${isCurrent ? "current-user" : ""}`;

        const medal = i === 0 ? "🥇" : i === 1 ? "🥈" : i === 2 ? "🥉" : `#${i + 1}`;
        tr.innerHTML = `
            <td>${medal}</td>
            <td>${escHtml(entry.name)}</td>
            <td>${entry.score}/${entry.total}</td>
            <td>${entry.date}</td>`;
        body.appendChild(tr);
    });
}

// ─── Init ────────────────────────────────────────────────────
document.addEventListener("DOMContentLoaded", () => {
    allMcqs = buildAllMcqs();
    showMtScreen("#mtEntry");
});
