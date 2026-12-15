// S3 英文大考終極溫習站 — 互動主控引擎
(() => {
  const DATA = window.STUDY_DATA;
  const Q_BANK = window.QUIZ_BANK;
  const STORAGE_KEY = "s3_unit3_revision_state_v1";

  const state = {
    mastered: new Set(),
    mistakeIds: new Set(),
    totalAnswered: 0,
    totalCorrect: 0,
    activeStage: "empathise",
    vocabFilter: "all",
    searchQuery: "",
    fcFilter: "all",
    fcIndex: 0,
    quizMode: "all",
    quizQueue: [],
    quizIndex: 0,
    sessionCorrect: 0,
    sessionWrong: 0,
    inFollowUp: false,
    currentQuestion: null,
    answeredCurrent: false
  };

  // ==================== Persistence ====================
  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return;
      const parsed = JSON.parse(raw);
      state.mastered = new Set(parsed.mastered || []);
      state.mistakeIds = new Set(parsed.mistakeIds || []);
      state.totalAnswered = parsed.totalAnswered || 0;
      state.totalCorrect = parsed.totalCorrect || 0;
    } catch (_) {}
  }

  function saveState() {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          mastered: Array.from(state.mastered),
          mistakeIds: Array.from(state.mistakeIds),
          totalAnswered: state.totalAnswered,
          totalCorrect: state.totalCorrect
        })
      );
    } catch (_) {}
    updateStatsUI();
  }

  function updateStatsUI() {
    const totalWords = DATA.vocab.length;
    const masteredCount = state.mastered.size;
    const acc = state.totalAnswered
      ? Math.round((state.totalCorrect / state.totalAnswered) * 100)
      : 0;

    document.getElementById("nav-mastery-count").textContent = masteredCount;
    document.getElementById("stat-mastered").textContent = `${masteredCount}/${totalWords}`;
    document.getElementById("stat-quiz-score").textContent = `${acc}%`;
    document.getElementById("stat-mistakes").textContent = state.mistakeIds.size;
    document.getElementById("mistake-badge").textContent = state.mistakeIds.size;
  }

  // ==================== British English Speech Synthesis ====================
  function speakBritish(text) {
    if (!("speechSynthesis" in window)) return;
    window.speechSynthesis.cancel();
    const cleanText = text.replace(/<[^>]+>/g, "").replace(/\s+/g, " ").trim();
    const utter = new SpeechSynthesisUtterance(cleanText);
    utter.lang = "en-GB";
    utter.rate = 0.92;
    const voices = window.speechSynthesis.getVoices();
    const gbVoice = voices.find((v) => v.lang.startsWith("en-GB"));
    if (gbVoice) utter.voice = gbVoice;
    window.speechSynthesis.speak(utter);
  }

  // ==================== Part 1: Design Thinking Pipeline & Cultural Cards ====================
  function renderDesignThinking() {
    const pipelineEl = document.getElementById("dt-pipeline");
    const detailEl = document.getElementById("dt-detail-box");

    pipelineEl.innerHTML = DATA.designThinkingStages
      .map(
        (st) => `
        <button class="dt-stage-btn ${st.id === state.activeStage ? "active" : ""}" data-stage="${st.id}">
          <span class="dt-step-num" style="background:${st.color}">STEP ${st.step}</span>
          <strong>${st.zh}</strong>
          <small>${st.en}</small>
        </button>
      `
      )
      .join("");

    const active = DATA.designThinkingStages.find((s) => s.id === state.activeStage);
    detailEl.innerHTML = `
      <div style="flex:1; min-width:260px;">
        <strong style="color:${active.color}; font-size:1rem;">STEP ${active.step} · ${active.zh} (${active.en})</strong>
        <p style="font-size:0.92rem; color:var(--ink-soft); margin-top:4px;">${active.desc}</p>
      </div>
      <div class="dt-word-chips">
        ${active.words
          .map((w) => `<button class="dt-word-chip" data-jump-word="${w}">→ ${w}</button>`)
          .join("")}
      </div>
    `;

    pipelineEl.querySelectorAll(".dt-stage-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.activeStage = btn.dataset.stage;
        renderDesignThinking();
      });
    });

    detailEl.querySelectorAll(".dt-word-chip").forEach((chip) => {
      chip.addEventListener("click", () => {
        const targetWord = chip.dataset.jumpWord;
        jumpToVocabWord(targetWord);
      });
    });
  }

  function renderCulturalInsights() {
    const el = document.getElementById("cultural-grid");
    el.innerHTML = DATA.culturalInsights
      .map(
        (c) => `
        <article class="cultural-card">
          <div class="cultural-head">
            <div class="cultural-icon">${c.icon}</div>
            <div>
              <div class="cultural-badge">${c.badge}</div>
              <h3>${c.title}</h3>
            </div>
          </div>
          <p>${c.summary}</p>
          <ul>
            ${c.points.map((p) => `<li>${p}</li>`).join("")}
          </ul>
        </article>
      `
      )
      .join("");
  }

  function jumpToVocabWord(wordText) {
    state.vocabFilter = "all";
    state.searchQuery = "";
    document.getElementById("vocab-search").value = "";
    syncVocabFilterButtons();
    renderVocabGrid();

    const matched = DATA.vocab.find(
      (v) => v.word.toLowerCase() === wordText.toLowerCase() || v.id === wordText
    );
    if (matched) {
      const card = document.getElementById(`card-${matched.id}`);
      if (card) {
        card.scrollIntoView({ behavior: "smooth", block: "center" });
        card.classList.remove("flash-highlight");
        void card.offsetWidth;
        card.classList.add("flash-highlight");
      }
    }
  }

  // ==================== Part 2: Vocab Deep-Dive Grid ====================
  function sectionPill(sec) {
    if (sec === "process") return `<span class="pill pill-teal">發明流程</span>`;
    if (sec === "qualities") return `<span class="pill pill-indigo">創科特質</span>`;
    return `<span class="pill pill-amber">片語動詞</span>`;
  }

  function syncVocabFilterButtons() {
    document.querySelectorAll("#vocab-filter-tabs .filter-btn").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.filter === state.vocabFilter);
    });
  }

  function getFilteredVocab() {
    const q = state.searchQuery.trim().toLowerCase();
    return DATA.vocab.filter((item) => {
      if (state.vocabFilter === "unmastered" && state.mastered.has(item.id)) return false;
      if (
        state.vocabFilter !== "all" &&
        state.vocabFilter !== "unmastered" &&
        item.section !== state.vocabFilter
      ) {
        return false;
      }
      if (!q) return true;
      const blob = [
        item.word,
        item.textbookForm,
        item.zhMeaning,
        item.deepExplanation,
        item.examTrap,
        item.memoryTrick.content,
        item.confusable
      ]
        .join(" ")
        .toLowerCase();
      return blob.includes(q);
    });
  }

  function renderVocabGrid() {
    const grid = document.getElementById("vocab-grid");
    const items = getFilteredVocab();

    if (!items.length) {
      grid.innerHTML = `
        <div class="vocab-card" style="grid-column:1/-1; text-align:center; padding:42px;">
          <h3>🎉 找不到符合條件的生字（或你已全部標記記熟！）</h3>
          <p class="muted-small">試著切換分類或清除搜尋關鍵字。</p>
        </div>
      `;
      return;
    }

    grid.innerHTML = items
      .map((item) => {
        const isMastered = state.mastered.has(item.id);
        return `
        <article class="vocab-card ${isMastered ? "mastered" : ""}" id="card-${item.id}">
          <div class="vc-top">
            <div class="vc-word-group">
              <div class="vc-badges">
                ${sectionPill(item.section)}
                <span class="pill" style="background:#F1F5F9; color:#475569;">${item.page}</span>
                <span class="pill" style="background:#F8FAFC; color:#64748B;">${item.pos}</span>
              </div>
              <div class="vc-word-row">
                <span class="vc-word">${item.word}</span>
                <span class="vc-ipa">${item.ipa}</span>
              </div>
              <div class="vc-zh">${item.zhMeaning}</div>
            </div>
            <div class="vc-actions">
              <button class="icon-btn" data-speak="${item.word}" title="英式發音">🔊 讀音</button>
              <button class="icon-btn ${isMastered ? "is-mastered" : ""}" data-toggle-master="${item.id}">
                ${isMastered ? "✅ 已記熟" : "☆ 記熟"}
              </button>
            </div>
          </div>

          <p class="vc-deep">${item.deepExplanation}</p>

          <div class="vc-sentence-box">
            <div class="vc-sentence-en">
              ${item.textbookSentence}
              <button class="icon-btn" style="padding:2px 7px; font-size:0.74rem; margin-left:6px;" data-speak-sentence="${item.id}" title="朗讀例句">🔊 例句</button>
            </div>
            <div class="vc-sentence-zh">${item.sentenceZh}</div>
          </div>

          <div class="vc-scene">
            <strong>🎨 腦海場景畫面：</strong>${item.sceneVisual}
          </div>

          <div class="vc-memory">
            <span class="vc-memory-tag">🧠 ${item.memoryTrick.type}</span>${item.memoryTrick.content}
          </div>

          <div class="vc-collocations">
            ${item.collocations
              .map((c) => `<span class="colloc-chip"><strong>${c.en}</strong><span>${c.zh}</span></span>`)
              .join("")}
          </div>

          <div class="vc-trap">
            <strong>⚠️ 大考防伏：</strong>${item.examTrap}
          </div>

          <div class="vc-confusable">
            🔄 易混淆對比：${item.confusable}
          </div>
        </article>
      `;
      })
      .join("");

    grid.querySelectorAll("[data-speak]").forEach((btn) => {
      btn.addEventListener("click", () => speakBritish(btn.dataset.speak));
    });

    grid.querySelectorAll("[data-speak-sentence]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const found = DATA.vocab.find((v) => v.id === btn.dataset.speakSentence);
        if (found) speakBritish(found.textbookSentence);
      });
    });

    grid.querySelectorAll("[data-toggle-master]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.dataset.toggleMaster;
        if (state.mastered.has(id)) state.mastered.delete(id);
        else state.mastered.add(id);
        saveState();
        renderVocabGrid();
        renderFlashcard();
      });
    });
  }

  // ==================== Part 3: P.29 Model Paragraph ====================
  function renderModelParagraph() {
    const mp = DATA.modelParagraph;
    const enEl = document.getElementById("model-paragraph-en");
    const zhEl = document.getElementById("model-paragraph-zh");
    const popEl = document.getElementById("paragraph-popover");
    const bonusEl = document.getElementById("bonus-phrases-list");

    enEl.innerHTML = mp.segments
      .map((seg) => {
        if (seg.highlight) {
          return `<button class="model-word-btn" data-mp-word="${seg.wordId}" data-mp-note="${seg.note}">${seg.text}</button>`;
        }
        if (seg.bonus) {
          return `<span title="${seg.bonus}" style="border-bottom:1.5px dashed var(--amber); font-weight:700;">${seg.text}</span>`;
        }
        return seg.text;
      })
      .join("");

    zhEl.textContent = mp.translation;

    enEl.querySelectorAll(".model-word-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const wordObj = DATA.vocab.find((v) => v.id === btn.dataset.mpWord);
        if (!wordObj) return;
        speakBritish(wordObj.word);
        popEl.hidden = false;
        popEl.innerHTML = `
          <div style="display:flex; justify-content:space-between; align-items:center; gap:10px;">
            <div>
              <strong>${wordObj.word}</strong> <code>${wordObj.ipa}</code> — ${wordObj.zhMeaning}
              <div style="font-size:0.84rem; color:#CBD5E1; margin-top:4px;">🧠 ${wordObj.memoryTrick.content}</div>
            </div>
            <button class="btn btn-sm btn-ghost" onclick="document.getElementById('card-${wordObj.id}')?.scrollIntoView({behavior:'smooth', block:'center'})">看詳解 →</button>
          </div>
        `;
      });
    });

    document.getElementById("speak-paragraph-btn").addEventListener("click", () => {
      const fullText = mp.segments.map((s) => s.text).join("");
      speakBritish(fullText);
    });

    bonusEl.innerHTML = mp.bonusPhrases
      .map(
        (b) => `
        <div class="bonus-item">
          <strong>${b.en} — ${b.zh}</strong>
          <small>💡 ${b.tip}</small>
        </div>
      `
      )
      .join("");
  }

  // ==================== Part 4: 3D Flashcards ====================
  function getFlashcardDeck() {
    return DATA.vocab.filter((v) => {
      if (state.fcFilter === "all") return true;
      if (state.fcFilter === "unmastered") return !state.mastered.has(v.id);
      return v.section === state.fcFilter;
    });
  }

  function renderFlashcard() {
    const deck = getFlashcardDeck();
    const fcEl = document.getElementById("flashcard");
    const front = document.getElementById("fc-front");
    const back = document.getElementById("fc-back");
    const counter = document.getElementById("fc-counter");

    fcEl.classList.remove("flipped");

    if (!deck.length) {
      counter.textContent = "0 / 0";
      front.innerHTML = `<h3>🏆 太厲害了！這個分類已全部記熟！</h3><p class="muted-small">切換「全部詞卡」再快速掃一遍吧。</p>`;
      back.innerHTML = front.innerHTML;
      return;
    }

    if (state.fcIndex >= deck.length) state.fcIndex = 0;
    if (state.fcIndex < 0) state.fcIndex = deck.length - 1;

    const item = deck[state.fcIndex];
    const isMastered = state.mastered.has(item.id);
    counter.textContent = `${state.fcIndex + 1} / ${deck.length}`;

    front.innerHTML = `
      <div class="vc-badges">
        ${sectionPill(item.section)}
        <span class="pill" style="background:#F1F5F9; color:#475569;">${item.page}</span>
        ${isMastered ? `<span class="pill" style="background:#ECFDF5; color:#059669;">✅ 已掌握</span>` : ""}
      </div>
      <div class="fc-front-word">${item.word}</div>
      <div class="vc-ipa">${item.ipa} · ${item.pos}</div>
      <div style="font-size:0.9rem; color:var(--ink-soft); max-width:520px;">${item.sceneVisual}</div>
      <div style="display:flex; gap:10px; margin-top:6px;">
        <button class="icon-btn" id="fc-speak-btn" type="button">🔊 聽英式發音</button>
        <span class="muted-small" style="align-self:center;">👆 點擊卡片翻面看詳解</span>
      </div>
    `;

    back.innerHTML = `
      <div style="display:flex; justify-content:space-between; align-items:center;">
        <strong style="font-size:1.3rem; color:var(--teal);">${item.word} — ${item.zhMeaning}</strong>
        <span class="pill" style="background:#F1F5F9; color:#475569;">${item.pos}</span>
      </div>
      <div class="vc-sentence-box" style="margin-top:4px;">
        <div class="vc-sentence-en">${item.textbookSentence}</div>
        <div class="vc-sentence-zh">${item.sentenceZh}</div>
      </div>
      <div class="vc-memory">
        <span class="vc-memory-tag">🧠 ${item.memoryTrick.type}</span>${item.memoryTrick.content}
      </div>
      <div class="vc-trap">
        <strong>⚠️ 防伏：</strong>${item.examTrap}
      </div>
    `;

    document.getElementById("fc-speak-btn").addEventListener("click", (e) => {
      e.stopPropagation();
      speakBritish(item.word);
    });
  }

  // ==================== Part 5: Interactive Quiz + Breakdown Engine ====================
  function buildQuizQueue(mode) {
    state.quizMode = mode;
    state.quizIndex = 0;
    state.sessionCorrect = 0;
    state.sessionWrong = 0;
    state.inFollowUp = false;
    state.answeredCurrent = false;

    const quizArena = document.getElementById("quiz-arena");
    const clozeArena = document.getElementById("cloze-arena");

    document.querySelectorAll("#quiz-modes .mode-btn").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.mode === mode);
    });

    if (mode === "cloze") {
      quizArena.hidden = true;
      clozeArena.hidden = false;
      renderClozeChallenge();
      return;
    }

    quizArena.hidden = false;
    clozeArena.hidden = true;

    let pool = [...Q_BANK.questions];
    if (mode === "mc") pool = pool.filter((q) => q.type === "mc");
    else if (mode === "trap") pool = pool.filter((q) => q.type === "trap");
    else if (mode === "fill") pool = pool.filter((q) => q.type === "fill");
    else if (mode === "mistakes") pool = pool.filter((q) => state.mistakeIds.has(q.id));

    state.quizQueue = pool;
    renderCurrentQuestion();
  }

  function renderCurrentQuestion() {
    const body = document.getElementById("quiz-card-body");
    const stepLabel = document.getElementById("quiz-step-label");
    const fillBar = document.getElementById("quiz-progress-fill");
    document.getElementById("quiz-correct-num").textContent = state.sessionCorrect;
    document.getElementById("quiz-wrong-num").textContent = state.sessionWrong;

    if (!state.quizQueue.length) {
      stepLabel.textContent = "0 / 0";
      fillBar.style.width = "100%";
      body.innerHTML = `
        <div style="text-align:center; padding:36px 12px;">
          <h3>${state.quizMode === "mistakes" ? "🎉 太棒了！你的錯題本目前是空的！" : "目前沒有題目"}</h3>
          <p class="muted-small" style="margin:8px 0 18px;">做「全範圍綜合模擬」時如有答錯，系統會自動收集到此處讓你精準重擊。</p>
          <button class="btn btn-primary" id="back-to-all-quiz">🎯 進入全範圍模擬大考</button>
        </div>
      `;
      document.getElementById("back-to-all-quiz").addEventListener("click", () => buildQuizQueue("all"));
      return;
    }

    if (state.quizIndex >= state.quizQueue.length) {
      stepLabel.textContent = "本輪完成！";
      fillBar.style.width = "100%";
      const total = state.sessionCorrect + state.sessionWrong;
      const pct = total ? Math.round((state.sessionCorrect / total) * 100) : 100;
      body.innerHTML = `
        <div style="text-align:center; padding:32px 12px;">
          <div style="font-size:2.6rem; margin-bottom:8px;">${pct >= 85 ? "🏆" : pct >= 60 ? "💪" : "🔥"}</div>
          <h3>本輪刷題完成！準確率：${pct}%</h3>
          <p class="muted-small" style="margin:8px 0 22px;">
            答對 ${state.sessionCorrect} 題 · 答錯 ${state.sessionWrong} 題。${
        state.mistakeIds.size > 0
          ? `目前錯題本還有 ${state.mistakeIds.size} 道待攻克題目，建議馬上消滅它們！`
          : "所有錯題已清空，狀態極佳！"
      }
          </p>
          <div style="display:flex; justify-content:center; gap:10px; flex-wrap:wrap;">
            ${
              state.mistakeIds.size > 0
                ? `<button class="btn btn-primary" id="retry-mistakes-btn">🔥 立即專攻錯題本 (${state.mistakeIds.size})</button>`
                : ""
            }
            <button class="btn btn-secondary" id="restart-mode-btn">🔁 再刷一輪</button>
            <button class="btn btn-ghost" id="goto-cloze-btn">📄 挑戰 P.29 範文 Cloze</button>
          </div>
        </div>
      `;
      document.getElementById("retry-mistakes-btn")?.addEventListener("click", () => buildQuizQueue("mistakes"));
      document.getElementById("restart-mode-btn").addEventListener("click", () => buildQuizQueue(state.quizMode));
      document.getElementById("goto-cloze-btn").addEventListener("click", () => buildQuizQueue("cloze"));
      return;
    }

    const baseQ = state.quizQueue[state.quizIndex];
    const q = state.inFollowUp && baseQ.followUp
      ? {
          ...baseQ.followUp,
          id: baseQ.id + "-followup",
          parentId: baseQ.id,
          type: "mc",
          badge: baseQ.badge,
          targetWordId: baseQ.targetWordId,
          memoryHook: baseQ.memoryHook,
          isFollowUp: true
        }
      : { ...baseQ, parentId: baseQ.id, isFollowUp: false };

    state.currentQuestion = q;
    state.answeredCurrent = false;

    const pct = Math.round(((state.quizIndex + 1) / state.quizQueue.length) * 100);
    stepLabel.textContent = `第 ${state.quizIndex + 1} / ${state.quizQueue.length} 題`;
    fillBar.style.width = `${pct}%`;

    const isFill = q.type === "fill";
    const letters = ["A", "B", "C", "D"];

    body.innerHTML = `
      <div class="q-meta-row">
        <span class="pill pill-coral">${q.badge}</span>
        ${q.isFollowUp ? `<span class="q-followup-tag">🔁 同類弱點鞏固變式題</span>` : ""}
        <button class="icon-btn" id="q-speak-btn" type="button" style="margin-left:auto;">🔊 朗讀題目</button>
      </div>
      <div class="q-prompt">${q.prompt}</div>

      ${
        isFill
          ? `
          <div class="fill-input-row">
            <input type="text" class="fill-input" id="fill-answer-input" placeholder="請輸入正確的英文詞形或英式拼寫..." autocomplete="off" />
            <button class="btn btn-primary" id="submit-fill-btn">提交作答</button>
          </div>
        `
          : `
          <div class="options-grid" id="options-grid">
            ${q.options
              .map(
                (opt, i) => `
              <button class="option-btn" data-opt="${opt.replace(/"/g, "&quot;")}">
                <span class="option-letter">${letters[i]}</span>
                <span>${opt}</span>
              </button>
            `
              )
              .join("")}
          </div>
        `
      }

      <div id="breakdown-slot"></div>
    `;

    document.getElementById("q-speak-btn").addEventListener("click", () => {
      speakBritish(q.prompt.replace(/______/g, "blank"));
    });

    if (isFill) {
      const inputEl = document.getElementById("fill-answer-input");
      const submitBtn = document.getElementById("submit-fill-btn");
      const handleFill = () => {
        if (state.answeredCurrent) return;
        const val = inputEl.value.trim();
        if (!val) return inputEl.focus();
        evaluateAnswer(val);
      };
      submitBtn.addEventListener("click", handleFill);
      inputEl.addEventListener("keydown", (e) => {
        if (e.key === "Enter") handleFill();
      });
    } else {
      body.querySelectorAll(".option-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
          if (state.answeredCurrent) return;
          evaluateAnswer(btn.dataset.opt);
        });
      });
    }
  }

  function evaluateAnswer(userAnswer) {
    const q = state.currentQuestion;
    state.answeredCurrent = true;
    state.totalAnswered += 1;

    let isCorrect = false;
    let correctDisplay = q.answer;

    if (q.type === "fill") {
      const norm = userAnswer.trim().toLowerCase();
      isCorrect = q.acceptedAnswers.some((a) => a.toLowerCase() === norm);
      correctDisplay = q.displayAnswer;
      const inputEl = document.getElementById("fill-answer-input");
      inputEl.disabled = true;
      document.getElementById("submit-fill-btn").disabled = true;
    } else {
      isCorrect = userAnswer === q.answer;
      document.querySelectorAll("#options-grid .option-btn").forEach((btn) => {
        btn.disabled = true;
        if (btn.dataset.opt === q.answer) btn.classList.add("correct");
        else if (btn.dataset.opt === userAnswer && !isCorrect) btn.classList.add("wrong");
      });
    }

    if (isCorrect) {
      state.sessionCorrect += 1;
      state.totalCorrect += 1;
      if (!q.isFollowUp) state.mistakeIds.delete(q.parentId);
    } else {
      state.sessionWrong += 1;
      state.mistakeIds.add(q.parentId);
    }
    saveState();

    document.getElementById("quiz-correct-num").textContent = state.sessionCorrect;
    document.getElementById("quiz-wrong-num").textContent = state.sessionWrong;

    // Build detailed 拆題分析 panel
    const slot = document.getElementById("breakdown-slot");
    let wrongDiagHtml = "";
    if (!isCorrect) {
      if (q.type === "fill") {
        let spellHint = `你輸入了 <code>${escapeHtml(userAnswer)}</code>，正確答案應為 <strong>${correctDisplay}</strong>。`;
        if (userAnswer.toLowerCase().includes("ize") || userAnswer.toLowerCase().includes("ized")) {
          spellHint += " ⚠️ 留意香港大考標準係英式拼寫 <strong>-ise / -ised</strong>！";
        }
        wrongDiagHtml = `
          <div class="bd-block bd-wrong-diagnosis">
            <strong class="bd-title">❌ 錯處精準診斷</strong>
            ${spellHint}
          </div>
        `;
      } else {
        const specificReason =
          (q.wrongReasons && q.wrongReasons[userAnswer]) ||
          "此選項在語意、詞性或固定搭配上與本句語境不符。";
        wrongDiagHtml = `
          <div class="bd-block bd-wrong-diagnosis">
            <strong class="bd-title">❌ 為何不能選「${userAnswer}」？</strong>
            ${specificReason}
          </div>
        `;
      }
    }

    // Also provide quick distractor review for full mastery
    let allDistractorsHtml = "";
    if (q.wrongReasons) {
      const entries = Object.entries(q.wrongReasons)
        .map(([k, v]) => `<li><strong>${k}</strong>：${v}</li>`)
        .join("");
      allDistractorsHtml = `
        <details style="margin-top:8px; font-size:0.86rem; color:var(--ink-soft);">
          <summary style="cursor:pointer; font-weight:700;">🔎 展開全部干擾項排除分析</summary>
          <ul style="padding-left:18px; margin-top:6px;">${entries}</ul>
        </details>
      `;
    }

    const baseQ = state.quizQueue[state.quizIndex];
    const canFollowUp = !q.isFollowUp && baseQ && baseQ.followUp;

    slot.innerHTML = `
      <div class="breakdown-panel ${isCorrect ? "is-correct" : "is-wrong"}">
        <div class="bd-verdict">
          ${
            isCorrect
              ? `✅ 答對了！正確答案：<strong>${correctDisplay}</strong>`
              : `❌ 差少少！正確答案是：<strong>${correctDisplay}</strong>（已加入錯題本）`
          }
        </div>

        <div class="bd-block">
          <strong class="bd-title">🔍 拆題第一步：鎖定題眼線索</strong>
          留意句中關鍵提示：<span class="bd-clue-text">${q.clue}</span>
        </div>

        ${wrongDiagHtml}

        <div class="bd-block">
          <strong class="bd-title">✅ 滿分解題思路</strong>
          ${q.breakdown}
          ${allDistractorsHtml}
        </div>

        <div class="bd-block" style="background:var(--amber-soft); border-color:#FDE68A; color:#78350F;">
          <strong class="bd-title">🧠 秒記記憶掛鈎</strong>
          ${q.memoryHook}
        </div>

        <div class="bd-actions">
          ${
            canFollowUp
              ? `<button class="btn btn-warn" id="do-followup-btn">🔁 同類鞏固：再出一題變式練習！</button>`
              : ""
          }
          <button class="btn btn-primary" id="next-question-btn">
            ${state.quizIndex + 1 < state.quizQueue.length ? "下一題 →" : "查看本輪成績 →"}
          </button>
          <button class="btn btn-ghost btn-sm" id="review-word-card-btn">📖 查看此字完整圖文卡</button>
        </div>
      </div>
    `;

    document.getElementById("do-followup-btn")?.addEventListener("click", () => {
      state.inFollowUp = true;
      renderCurrentQuestion();
    });

    document.getElementById("next-question-btn").addEventListener("click", () => {
      state.inFollowUp = false;
      state.quizIndex += 1;
      renderCurrentQuestion();
    });

    document.getElementById("review-word-card-btn").addEventListener("click", () => {
      jumpToVocabWord(q.targetWordId);
    });
  }

  // ==================== P.29 Cloze Challenge ====================
  function renderClozeChallenge() {
    const el = document.getElementById("cloze-arena");
    const blanks = Q_BANK.clozePassage.blanks;

    const makeSelect = (idx) => {
      const b = blanks[idx];
      const opts = b.options.map((o) => `<option value="${o}">${o}</option>`).join("");
      return `<select class="cloze-select" data-cloze-id="${b.id}"><option value="">(${idx + 1}) 請選擇...</option>${opts}</select>`;
    };

    el.innerHTML = `
      <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px;">
        <div>
          <h3>📄 ${Q_BANK.clozePassage.title}</h3>
          <p class="muted-small">${Q_BANK.clozePassage.instruction}</p>
        </div>
        <button class="btn btn-ghost btn-sm" id="reset-cloze-btn">🔄 清空重做</button>
      </div>

      <div class="cloze-text">
        My friend Eve is a ${makeSelect(0)} and energetic person who can think up fun and ${makeSelect(1)} ideas effortlessly.
        She is also ${makeSelect(2)} and ${makeSelect(3)}, while being ${makeSelect(4)} at the same time.
        She always shows a strong desire to succeed, as well as a willingness to try out new ways of doing things.
        Furthermore, rather than just focusing on the present, Eve is ${makeSelect(5)} and ${makeSelect(6)} about new possibilities.
        She has what it takes to be a promising inventor. I'm eager to hear about her next innovative idea.
      </div>

      <div style="display:flex; gap:12px; align-items:center; flex-wrap:wrap;">
        <button class="btn btn-primary" id="check-cloze-btn">✅ 核對答案並拆題分析</button>
        <span id="cloze-score-msg" style="font-weight:800;"></span>
      </div>

      <div class="cloze-feedback-list" id="cloze-feedback-list"></div>
    `;

    document.getElementById("reset-cloze-btn").addEventListener("click", renderClozeChallenge);

    document.getElementById("check-cloze-btn").addEventListener("click", () => {
      let score = 0;
      const fbHtml = [];
      blanks.forEach((b, i) => {
        const sel = el.querySelector(`[data-cloze-id="${b.id}"]`);
        const ok = sel.value === b.answer;
        sel.classList.remove("correct", "wrong");
        sel.classList.add(ok ? "correct" : "wrong");
        if (ok) score += 1;
        fbHtml.push(`
          <div class="bd-block ${ok ? "" : "bd-wrong-diagnosis"}">
            <strong class="bd-title">${ok ? "✅" : "❌"} 第 (${i + 1}) 空：正確答案 <code>${b.answer}</code></strong>
            <div style="font-size:0.86rem;">${b.hint}</div>
          </div>
        `);
      });
      document.getElementById("cloze-score-msg").textContent =
        score === blanks.length
          ? `🏆 滿分 ${score}/${blanks.length}！這段範文已完全印入腦海！`
          : `得分：${score}/${blanks.length} — 看看下方紅色拆題提示，再重試一次拿滿分！`;
      document.getElementById("cloze-feedback-list").innerHTML = fbHtml.join("");
    });
  }

  function escapeHtml(str) {
    return str
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  // ==================== Event Wiring ====================
  function bindEvents() {
    // Vocab filters
    document.querySelectorAll("#vocab-filter-tabs .filter-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.vocabFilter = btn.dataset.filter;
        syncVocabFilterButtons();
        renderVocabGrid();
      });
    });

    // Category artwork cards jump to filter
    document.querySelectorAll(".art-mini-card").forEach((card) => {
      card.addEventListener("click", () => {
        state.vocabFilter = card.dataset.jumpFilter;
        syncVocabFilterButtons();
        renderVocabGrid();
        document.getElementById("vocab-filter-tabs").scrollIntoView({ behavior: "smooth", block: "start" });
      });
    });

    // Search
    document.getElementById("vocab-search").addEventListener("input", (e) => {
      state.searchQuery = e.target.value;
      renderVocabGrid();
    });

    // Flashcards
    document.getElementById("flashcard").addEventListener("click", () => {
      document.getElementById("flashcard").classList.toggle("flipped");
    });

    document.querySelectorAll("#fc-filters .filter-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.fcFilter = btn.dataset.fc;
        state.fcIndex = 0;
        document.querySelectorAll("#fc-filters .filter-btn").forEach((b) =>
          b.classList.toggle("active", b === btn)
        );
        renderFlashcard();
      });
    });

    document.getElementById("fc-prev").addEventListener("click", () => {
      state.fcIndex -= 1;
      renderFlashcard();
    });

    document.getElementById("fc-next").addEventListener("click", () => {
      state.fcIndex += 1;
      renderFlashcard();
    });

    document.getElementById("fc-got-it").addEventListener("click", () => {
      const deck = getFlashcardDeck();
      if (!deck.length) return;
      state.mastered.add(deck[state.fcIndex].id);
      saveState();
      renderVocabGrid();
      if (state.fcFilter !== "unmastered") state.fcIndex += 1;
      renderFlashcard();
    });

    document.getElementById("fc-need-review").addEventListener("click", () => {
      const deck = getFlashcardDeck();
      if (!deck.length) return;
      state.mastered.delete(deck[state.fcIndex].id);
      saveState();
      renderVocabGrid();
      state.fcIndex += 1;
      renderFlashcard();
    });

    // Quiz modes
    document.querySelectorAll("#quiz-modes .mode-btn").forEach((btn) => {
      btn.addEventListener("click", () => buildQuizQueue(btn.dataset.mode));
    });

    // Reset progress
    document.getElementById("reset-progress-btn").addEventListener("click", () => {
      if (!confirm("確定要重設所有已記熟紀錄與錯題本嗎？")) return;
      state.mastered.clear();
      state.mistakeIds.clear();
      state.totalAnswered = 0;
      state.totalCorrect = 0;
      saveState();
      renderVocabGrid();
      renderFlashcard();
      buildQuizQueue("all");
    });
  }

  // ==================== Init ====================
  loadState();
  updateStatsUI();
  renderDesignThinking();
  renderCulturalInsights();
  renderVocabGrid();
  renderModelParagraph();
  renderFlashcard();
  buildQuizQueue("all");
  bindEvents();
})();
