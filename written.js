/* ============================================================
   WebDev Prep — Written Q&A Page Logic
   ============================================================ */

// ─── State ───────────────────────────────────────────────────
let allWritten = [];
let filteredWritten = [];
let writtenVisible = CONFIG.writtenPerLoad;
let activeTopic = "all";
let activeLevel = "all";
let searchQuery = "";

// ─── Render Written Q&A ─────────────────────────────────────
function renderWritten() {
    const grid = $("#writtenGrid");
    const loadBtn = $("#loadMoreBtn");
    if (!grid) return;

    grid.innerHTML = "";
    const visible = filteredWritten.slice(0, writtenVisible);

    if (visible.length === 0) {
        grid.innerHTML = `<div class="qa-card" style="grid-column: 1/-1; text-align:center; padding:48px;">
            <p style="font-size:1.1rem; color:var(--clr-text-secondary);">No written questions match your filters.</p>
        </div>`;
        return;
    }

    visible.forEach((item, idx) => {
        const col = document.createElement("div");
        col.className = "qa-card";
        col.style.animationDelay = `${idx * 0.05}s`;

        const topicClass = topicColors[item.topic] || "basics";

        col.innerHTML = `
            <div class="qa-meta">
                <span class="badge badge-${topicClass}">${item.topic}</span>
                <span class="badge badge-source">${item.source}</span>
            </div>
            <div class="qa-question">Q${item.id}: ${escHtml(item.question)}</div>
            <details class="qa-reveal">
                <summary>
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 12h6M12 9v6"/></svg>
                    Show Answer
                </summary>
                <div class="qa-answer"><strong>Answer:</strong> ${escHtml(item.answer)}</div>
            </details>`;

        grid.appendChild(col);
    });

    if (loadBtn) {
        if (writtenVisible >= filteredWritten.length) {
            loadBtn.disabled = true;
            loadBtn.textContent = "All Questions Loaded ✓";
        } else {
            loadBtn.disabled = false;
            loadBtn.textContent = `Load More Q&A (${filteredWritten.length - writtenVisible} remaining)`;
        }
    }
}

// ─── Filtering ───────────────────────────────────────────────
function applyWrittenFilters() {
    const topic = activeTopic;
    const query = searchQuery.toLowerCase().trim();

    filteredWritten = allWritten.filter(w => {
        const topicOk = topic === "all" || w.topic === topic;
        if (!topicOk) return false;
        if (!query) return true;
        const searchable = (w.question + " " + w.topic + " " + w.answer).toLowerCase();
        return searchable.includes(query);
    });

    writtenVisible = CONFIG.writtenPerLoad;
}

function applyFiltersAndRender() {
    applyWrittenFilters();
    renderWritten();
    updateActivePills();
}

function updateActivePills() {
    $$(".pill[data-topic]").forEach(p => {
        p.classList.toggle("active", p.dataset.topic === activeTopic);
    });
}

// ─── Event Bindings ──────────────────────────────────────────
function bindEvents() {
    $$(".pill[data-topic]").forEach(p => {
        p.addEventListener("click", () => {
            activeTopic = p.dataset.topic;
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

    const loadBtn = $("#loadMoreBtn");
    if (loadBtn) loadBtn.addEventListener("click", () => {
        writtenVisible += CONFIG.writtenPerLoad;
        renderWritten();
    });
}

// ─── Init ────────────────────────────────────────────────────
document.addEventListener("DOMContentLoaded", () => {
    allWritten = buildAllWritten();
    filteredWritten = [...allWritten];
    renderWritten();
    bindEvents();
});
