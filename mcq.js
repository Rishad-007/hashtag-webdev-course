/* ============================================================
   WebDev Prep — MCQ Page Logic
   ============================================================ */

// ─── State ───────────────────────────────────────────────────
let allMcqs = [];
let filteredMcqs = [];
let currentPage = 1;
let activeTopic = "all";
let activeLevel = "all";
let searchQuery = "";
let answersVisible = false;

// ─── Render Topic Distribution ───────────────────────────────
function renderTopicDistribution() {
    const container = $("#topicDistribution");
    if (!container) return;
    container.innerHTML = "";
    const counts = {};
    filteredMcqs.forEach(m => { counts[m.topic] = (counts[m.topic] || 0) + 1; });
    CONFIG.topics.forEach(t => {
        const chip = document.createElement("span");
        chip.className = `topic-chip badge-${topicColors[t] || 'basics'}`;
        chip.textContent = `${t}: ${counts[t] || 0}`;
        container.appendChild(chip);
    });
}

// ─── Render MCQ Grid ─────────────────────────────────────────
function renderMcqs() {
    const grid = $("#mcqGrid");
    const currentPageEl = $("#currentPage");
    const totalPagesEl = $("#totalPages");
    const showingEl = $("#showingCount");
    const totalEl = $("#totalCount");
    const prevBtn = $("#prevBtn");
    const nextBtn = $("#nextBtn");
    const pageDots = $("#pageDots");
    if (!grid) return;

    const totalPages = Math.max(1, Math.ceil(filteredMcqs.length / CONFIG.mcqPerPage));
    if (currentPage > totalPages) currentPage = totalPages;

    const start = (currentPage - 1) * CONFIG.mcqPerPage;
    const pageItems = filteredMcqs.slice(start, start + CONFIG.mcqPerPage);

    if (totalEl) totalEl.textContent = filteredMcqs.length;
    if (showingEl) showingEl.textContent = pageItems.length;

    grid.innerHTML = "";

    if (pageItems.length === 0) {
        grid.innerHTML = `<div class="mcq-card" style="grid-column: 1/-1; text-align:center; padding:48px;">
            <p style="font-size:1.1rem; color:var(--clr-text-secondary);">No questions match your filters. Try different criteria.</p>
        </div>`;
        return;
    }

    pageItems.forEach((mcq, idx) => {
        const card = document.createElement("div");
        card.className = "mcq-card";
        card.style.animationDelay = `${idx * 0.05}s`;
        card.dataset.mcqCardId = mcq.id;

        const topicClass = topicColors[mcq.topic] || "basics";
        const levelClass = `badge-level-${mcq.level.toLowerCase()}`;

        const optionsHtml = mcq.options.map((opt, oi) => {
            const label = String.fromCharCode(65 + oi);
            return `<div class="mcq-option" data-option-index="${oi}">
                <span class="option-label">${label}</span>
                <span>${escHtml(opt)}</span>
            </div>`;
        }).join("");

        const correctLetter = String.fromCharCode(65 + mcq.answerIndex);

        card.innerHTML = `
            <div class="mcq-head">
                <span class="badge badge-id">Q${mcq.id}</span>
                <span class="badge badge-${topicClass}">${mcq.topic}</span>
                <span class="badge ${levelClass}">${mcq.level}</span>
                <span class="badge badge-source">${mcq.source}</span>
            </div>
            <div class="mcq-question">${escHtml(mcq.question)}</div>
            <div class="memory-hook">
                <span class="hook-icon">💡</span>
                <span><strong>Memory hook:</strong> ${memoryHooks[mcq.topic] || "Break it into small pieces and connect to what you know."}</span>
            </div>
            <div class="mcq-options">${optionsHtml}</div>
            <button class="btn-reveal" data-card-id="${mcq.id}" type="button">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>
                Show Answer
            </button>
            <div class="answer-content" id="answer-${mcq.id}">
                <div class="answer-text"><strong>Correct answer:</strong> ${correctLetter}. ${escHtml(mcq.options[mcq.answerIndex])}</div>
                <div class="explanation-text"><strong>Explanation:</strong> ${mcq.explanation}</div>
            </div>`;

        grid.appendChild(card);
    });

    if (currentPageEl) currentPageEl.textContent = currentPage;
    if (totalPagesEl) totalPagesEl.textContent = totalPages;
    if (prevBtn) prevBtn.disabled = currentPage <= 1;
    if (nextBtn) nextBtn.disabled = currentPage >= totalPages;

    if (pageDots) {
        pageDots.innerHTML = "";
        const maxDots = Math.min(totalPages, 7);
        let startDot = Math.max(1, currentPage - 3);
        let endDot = Math.min(totalPages, startDot + maxDots - 1);
        if (endDot - startDot < maxDots - 1) startDot = Math.max(1, endDot - maxDots + 1);

        if (startDot > 1) {
            const dot = document.createElement("span");
            dot.className = "page-dot";
            dot.dataset.page = "1";
            dot.textContent = "1";
            dot.addEventListener("click", () => { currentPage = 1; applyFiltersAndRender(); });
            pageDots.appendChild(dot);
            if (startDot > 2) {
                const dot = document.createElement("span");
                dot.className = "page-dot";
                dot.textContent = "⋯";
                dot.style.width = "auto";
                dot.style.background = "none";
                dot.style.cursor = "default";
                pageDots.appendChild(dot);
            }
        }

        for (let i = startDot; i <= endDot; i++) {
            const dot = document.createElement("span");
            dot.className = `page-dot ${i === currentPage ? "active" : ""}`;
            dot.dataset.page = i;
            dot.addEventListener("click", () => { currentPage = i; applyFiltersAndRender(); });
            pageDots.appendChild(dot);
        }

        if (endDot < totalPages) {
            if (endDot < totalPages - 1) {
                const dot = document.createElement("span");
                dot.className = "page-dot";
                dot.textContent = "⋯";
                dot.style.width = "auto";
                dot.style.background = "none";
                dot.style.cursor = "default";
                pageDots.appendChild(dot);
            }
            const dot = document.createElement("span");
            dot.className = "page-dot";
            dot.dataset.page = totalPages;
            dot.textContent = totalPages;
            dot.addEventListener("click", () => { currentPage = totalPages; applyFiltersAndRender(); });
            pageDots.appendChild(dot);
        }
    }

    renderTopicDistribution();
}

// ─── Answer Reveal Logic ────────────────────────────────────
function toggleCardAnswer(cardId) {
    const card = document.querySelector(`[data-mcq-card-id="${cardId}"]`);
    if (!card) return;

    const btn = card.querySelector(".btn-reveal");
    const content = card.querySelector(".answer-content");
    const options = card.querySelectorAll(".mcq-option");

    if (content.classList.contains("open")) {
        content.classList.remove("open");
        options.forEach(o => o.classList.remove("correct", "wrong"));
        btn.classList.remove("revealed");
        btn.innerHTML = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg> Show Answer`;
        return;
    }

    const mcq = allMcqs.find(m => m.id === parseInt(cardId));
    if (!mcq) return;

    options.forEach((o, i) => {
        if (i === mcq.answerIndex) o.classList.add("correct");
        else o.classList.add("wrong");
    });

    content.classList.add("open");
    btn.classList.add("revealed");
    btn.innerHTML = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M17.94 17.94A10.07 10.07 0 0112 20c-7 0-11-8-11-8a18.45 18.45 0 015.06-5.94M9.9 4.24A9.12 9.12 0 0112 4c7 0 11 8 11 8a18.5 18.5 0 01-2.16 3.19m-6.72-1.07a3 3 0 11-4.24-4.24M1 1l22 22"/></svg> Hide Answer`;
}

function revealAllAnswers(show) {
    $$(".mcq-card").forEach(card => {
        const btn = card.querySelector(".btn-reveal");
        if (!btn) return;
        const cardId = btn.dataset.cardId;
        if (!cardId) return;

        const content = card.querySelector(".answer-content");
        const options = card.querySelectorAll(".mcq-option");
        const mcq = allMcqs.find(m => m.id === parseInt(cardId));
        if (!mcq) return;

        if (show) {
            options.forEach((o, i) => {
                if (i === mcq.answerIndex) o.classList.add("correct");
                else o.classList.add("wrong");
            });
            content.classList.add("open");
            btn.classList.add("revealed");
            btn.innerHTML = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M17.94 17.94A10.07 10.07 0 0112 20c-7 0-11-8-11-8a18.45 18.45 0 015.06-5.94M9.9 4.24A9.12 9.12 0 0112 4c7 0 11 8 11 8a18.5 18.5 0 01-2.16 3.19m-6.72-1.07a3 3 0 11-4.24-4.24M1 1l22 22"/></svg> Hide Answer`;
        } else {
            options.forEach(o => o.classList.remove("correct", "wrong"));
            content.classList.remove("open");
            btn.classList.remove("revealed");
            btn.innerHTML = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg> Show Answer`;
        }
    });
}

// ─── Filtering ───────────────────────────────────────────────
function applyFilters() {
    const topic = activeTopic;
    const level = activeLevel;
    const query = searchQuery.toLowerCase().trim();

    filteredMcqs = allMcqs.filter(m => {
        const topicOk = topic === "all" || m.topic === topic;
        const levelOk = level === "all" || m.level === level;
        if (!topicOk || !levelOk) return false;
        if (!query) return true;
        const searchable = (m.question + " " + m.topic + " " + m.level + " " + m.explanation + " " + m.options.join(" ")).toLowerCase();
        return searchable.includes(query);
    });

    currentPage = 1;
}

function applyFiltersAndRender() {
    applyFilters();
    renderMcqs();
    updateActivePills();
}

function updateActivePills() {
    $$(".pill[data-topic]").forEach(p => {
        p.classList.toggle("active", p.dataset.topic === activeTopic);
    });
    $$(".pill[data-level]").forEach(p => {
        p.classList.toggle("active", p.dataset.level === activeLevel);
    });
}

// ─── Random Question ─────────────────────────────────────────
function showRandomQuestion() {
    const available = filteredMcqs.length;
    if (available === 0) return;
    const idx = Math.floor(Math.random() * available);
    const targetId = filteredMcqs[idx].id;
    const pageIdx = filteredMcqs.findIndex(m => m.id === targetId);
    currentPage = Math.floor(pageIdx / CONFIG.mcqPerPage) + 1;
    applyFiltersAndRender();
    setTimeout(() => {
        const card = document.querySelector(`[data-mcq-card-id="${targetId}"]`);
        if (card) card.scrollIntoView({ behavior: "smooth", block: "center" });
    }, 100);
}

// ─── Event Bindings ──────────────────────────────────────────
function bindEvents() {
    $$(".pill[data-topic]").forEach(p => {
        p.addEventListener("click", () => {
            activeTopic = p.dataset.topic;
            applyFiltersAndRender();
        });
    });

    $$(".pill[data-level]").forEach(p => {
        p.addEventListener("click", () => {
            activeLevel = p.dataset.level;
            applyFiltersAndRender();
        });
    });

    const searchInput = $("#searchInput");
    const searchBtn = $("#searchBtn");
    let searchTimer;
    if (searchInput) {
        searchInput.addEventListener("input", () => {
            clearTimeout(searchTimer);
            searchTimer = setTimeout(() => {
                searchQuery = searchInput.value;
                applyFiltersAndRender();
            }, 300);
        });
        searchInput.addEventListener("keydown", e => {
            if (e.key === "Enter") {
                e.preventDefault();
                searchQuery = searchInput.value;
                applyFiltersAndRender();
            }
        });
    }
    if (searchBtn) {
        searchBtn.addEventListener("click", () => {
            searchQuery = searchInput ? searchInput.value : "";
            applyFiltersAndRender();
        });
    }

    const prevBtn = $("#prevBtn");
    const nextBtn = $("#nextBtn");
    if (prevBtn) prevBtn.addEventListener("click", () => { if (currentPage > 1) { currentPage--; renderMcqs(); } });
    if (nextBtn) nextBtn.addEventListener("click", () => {
        const total = Math.ceil(filteredMcqs.length / CONFIG.mcqPerPage);
        if (currentPage < total) { currentPage++; renderMcqs(); }
    });

    const mcqGrid = $("#mcqGrid");
    if (mcqGrid) {
        mcqGrid.addEventListener("click", (e) => {
            const btn = e.target.closest(".btn-reveal");
            if (btn) toggleCardAnswer(btn.dataset.cardId);
        });
    }

    const revealBtn = $("#revealAllBtn");
    if (revealBtn) {
        revealBtn.addEventListener("click", () => {
            answersVisible = !answersVisible;
            revealBtn.classList.toggle("active", answersVisible);
            revealBtn.innerHTML = answersVisible
                ? `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M17.94 17.94A10.07 10.07 0 0112 20c-7 0-11-8-11-8a18.45 18.45 0 015.06-5.94M9.9 4.24A9.12 9.12 0 0112 4c7 0 11 8 11 8a18.5 18.5 0 01-2.16 3.19m-6.72-1.07a3 3 0 11-4.24-4.24M1 1l22 22"/></svg> Hide All`
                : `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg> Reveal All`;
            revealAllAnswers(answersVisible);
        });
    }

    const randomBtn = $("#randomBtn");
    if (randomBtn) randomBtn.addEventListener("click", showRandomQuestion);
}

// ─── Init ────────────────────────────────────────────────────
document.addEventListener("DOMContentLoaded", () => {
    allMcqs = buildAllMcqs();
    filteredMcqs = [...allMcqs];
    renderMcqs();
    renderTopicDistribution();
    bindEvents();
});
