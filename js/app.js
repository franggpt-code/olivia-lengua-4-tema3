// =============================================================================
// CONTROLADOR DE LA APLICACIÓN (SPA) · LENGUA CASTELLANA 4.º PRIMARIA · TEMA 3 (v2.0)
// "Prefijos, Palabras Llanas, Demostrativos, Obras Narrativas y el Anuncio"
// Entrenador Pedagógico para Olivia · Santillana CLAVES
// =============================================================================

class LenguaApp {
  constructor() {
    this.data = window.LENGUA_DATA || (typeof LENGUA_DATA !== "undefined" ? LENGUA_DATA : null);
    this.currentView = "home";
    this.studentName = "Olivia";
    this.stars = 0;
    this.voiceEnabled = false;
    this.soundEnabled = true;

    // Estado de Misiones
    this.missionsState = {
      completed: {},
      currentMissionId: null,
      currentQuestionIndex: 0,
      score: 0,
      currentAnswer: null,
      answered: false
    };

    // Estado de Exámenes
    this.examState = {
      activeExamId: null, // 'testA' | 'testB'
      currentQuestionIndex: 0,
      answers: [],
      finished: false,
      lastScore: null,
      contextOpen: true
    };
    this.activeBlankIndex = 0;
    this.activeTextInputIndex = 0;

    // Estado de Desafío Express
    this.expressState = {
      currentQuestion: null,
      lastIndex: -1,
      streak: 0,
      answered: false
    };

    // Estado de Arcade
    this.arcadeState = {
      currentModeId: "prefijos",
      score: 0,
      streak: 0,
      highScore: 0,
      timeLeft: 45,
      timerId: null,
      flashTimerId: null,
      isPlaying: false,
      currentQuestion: null,
      lastIndex: -1
    };

    // Estado del Laboratorio
    this.labState = {
      activeTab: "prefijos",
      selectedPrefix: "des-",
      selectedRoot: "peinado",
      selectedTrapIndex: 0,
      selectedLlanaIndex: 0,
      llanasFilter: "all",
      demoBuilder: {
        distance: "cerca",
        gender: "m",
        number: "s"
      },
      adBuilder: {
        icon: "🧭",
        product: "Brújula Submarina Aqua-Visor",
        feature: "Aguja imantada brillante, sumergible hasta 20 metros y carcasa resistente al agua.",
        eslogan: "¡Sigue su aguja y descubre los tesoros del río!",
        price: "4 bellotas doradas en la Tienda del Bosque"
      }
    };

    this.init();
  }

  // Inicialización global
  init() {
    this.detectFlexGapSupport();
    if (!this.data) {
      console.error("LENGUA_DATA no está cargado.");
      return;
    }
    this.loadState();
    this.updateHeaderStats();
    this.renderHome();
    this.renderMissionsList();
    this.renderCheatsheet();
    this.resetArcadeScreen();
    this.setupLab();
    this.bindEvents();

    if (window.soundManager) {
      window.soundManager.soundEnabled = this.soundEnabled;
      window.soundManager.voiceEnabled = this.voiceEnabled;
    }
  }

  // Detección de soporte Flexbox gap (necesario en iOS 12.5.8 / Safari < 14.1)
  detectFlexGapSupport() {
    try {
      if (!document || !document.createElement || !document.body) return;
      const flex = document.createElement("div");
      flex.style.display = "flex";
      flex.style.flexDirection = "column";
      flex.style.rowGap = "1px";
      flex.style.position = "absolute";
      flex.style.visibility = "hidden";
      flex.appendChild(document.createElement("div"));
      flex.appendChild(document.createElement("div"));
      document.body.appendChild(flex);
      const isSupported = flex.scrollHeight === 1;
      document.body.removeChild(flex);
      if (!isSupported && document.documentElement && document.documentElement.classList) {
        document.documentElement.classList.add("no-flex-gap");
      }
    } catch (e) {
      if (document.documentElement && document.documentElement.classList) {
        document.documentElement.classList.add("no-flex-gap");
      }
    }
  }

  scrollToTop() {
    try {
      if ("scrollBehavior" in document.documentElement.style) {
        window.scrollTo({ top: 0, behavior: "smooth" });
      } else {
        window.scrollTo(0, 0);
      }
    } catch (e) {
      if (window.scrollTo) window.scrollTo(0, 0);
    }
  }

  launchConfetti(opts) {
    if (!window.confetti) return;
    try {
      const cfg = Object.assign({ useWorker: false }, opts || {});
      window.confetti(cfg);
    } catch (e) {
      console.warn("Confetti no disponible", e);
    }
  }

  speakCurrentMissionQuestion() {
    if (!window.soundManager || !this.data) return;
    const mission = this.data.missions.find(m => m.id === this.missionsState.currentMissionId);
    const q = mission && mission.questions[this.missionsState.currentQuestionIndex];
    if (q) window.soundManager.speak(q.question, true);
  }

  speakExamContext() {
    if (!window.soundManager || !this.data) return;
    const exam = this.data.exams[this.examState.activeExamId];
    if (exam && exam.context) window.soundManager.speak(exam.context, true);
  }

  speakCurrentExamQuestion() {
    if (!window.soundManager || !this.data) return;
    const exam = this.data.exams[this.examState.activeExamId];
    const q = exam && exam.questions[this.examState.currentQuestionIndex];
    if (q) window.soundManager.speak(q.question, true);
  }

  speakCurrentExpressQuestion() {
    if (!window.soundManager || !this.expressState.currentQuestion) return;
    window.soundManager.speak(this.expressState.currentQuestion.q, true);
  }

  // Carga y guardado local de progreso
  loadState() {
    try {
      const saved = localStorage.getItem("olivia_lengua_t3_state");
      if (saved) {
        const parsed = JSON.parse(saved);
        this.stars = parsed.stars || 0;
        this.studentName = parsed.studentName || "Olivia";
        this.missionsState.completed = parsed.completedMissions || {};
        this.arcadeState.highScore = parsed.arcadeHighScore || 0;
        this.examState.lastScore = (parsed.lastScore !== undefined) ? parsed.lastScore : null;
      }
    } catch (e) {
      console.warn("No se pudo cargar el estado de localStorage", e);
    }
  }

  saveState() {
    try {
      const state = {
        stars: this.stars,
        studentName: this.studentName,
        completedMissions: this.missionsState.completed,
        arcadeHighScore: this.arcadeState.highScore,
        lastScore: this.examState.lastScore
      };
      localStorage.setItem("olivia_lengua_t3_state", JSON.stringify(state));
    } catch (e) {
      console.warn("No se pudo guardar el estado", e);
    }
  }

  addStars(amount) {
    this.stars += amount;
    this.saveState();
    this.updateHeaderStats();
  }

  updateHeaderStats() {
    const starEl = document.getElementById("star-count");
    if (starEl) starEl.textContent = this.stars;

    const btnVoice = document.getElementById("btn-voice");
    if (btnVoice) {
      btnVoice.classList.toggle("bg-amber-100", this.voiceEnabled);
      btnVoice.classList.toggle("text-amber-700", this.voiceEnabled);
      btnVoice.classList.toggle("border-amber-300", this.voiceEnabled);
    }

    const btnSound = document.getElementById("btn-sound");
    if (btnSound) {
      btnSound.classList.toggle("bg-amber-100", this.soundEnabled);
      btnSound.classList.toggle("text-amber-700", this.soundEnabled);
      btnSound.classList.toggle("border-amber-300", this.soundEnabled);
    }
  }

  toggleSound() {
    if (window.soundManager) {
      this.soundEnabled = window.soundManager.toggleSound();
    } else {
      this.soundEnabled = !this.soundEnabled;
    }
    this.updateHeaderStats();
  }

  toggleVoice() {
    if (window.soundManager) {
      this.voiceEnabled = window.soundManager.toggleVoice();
    } else {
      this.voiceEnabled = !this.voiceEnabled;
    }
    this.updateHeaderStats();
    if (this.voiceEnabled && window.soundManager) {
      window.soundManager.speak("Lectura en voz alta activada.");
    }
  }

  // Navegación SPA entre secciones
  navigate(viewId) {
    if (window.soundManager) {
      window.soundManager.playClick();
      window.soundManager.stopVoice();
    }
    if (this.arcadeState.isPlaying && viewId !== "arcade") {
      this.stopArcade();
    }

    const views = ["home", "misiones", "examen", "express", "arcade", "laboratorio", "chuleta"];
    views.forEach(v => {
      const el = document.getElementById(`view-${v}`);
      if (el) el.classList.toggle("hidden", v !== viewId);

      const navBtn = document.getElementById(`nav-${v}`);
      if (navBtn) {
        if (v === viewId) {
          navBtn.classList.add("text-amber-700", "bg-amber-50", "font-black");
          navBtn.classList.remove("text-slate-600");
        } else {
          navBtn.classList.remove("text-amber-700", "bg-amber-50", "font-black");
          navBtn.classList.add("text-slate-600");
        }
      }
    });

    this.currentView = viewId;
    this.scrollToTop();

    if (viewId === "home") this.renderHome();
    if (viewId === "misiones") this.renderMissionsList();
    if (viewId === "express") this.startExpressQuestion();
    if (viewId === "arcade" && !this.arcadeState.isPlaying) this.resetArcadeScreen();
    if (viewId === "laboratorio") this.renderLab();
    if (viewId === "chuleta") this.renderCheatsheet();
  }

  bindEvents() {
    window.addEventListener("keydown", (e) => {
      // Teclas en Arcade (soporta 2 o 3 botones)
      if (this.currentView === "arcade" && this.arcadeState.isPlaying) {
        const mode = this.data.arcade.modes.find(m => m.id === this.arcadeState.currentModeId);
        if (!mode) return;
        if (e.key === "ArrowLeft" || e.key === "1") {
          e.preventDefault();
          this.handleArcadeAnswer(0);
        } else if (e.key === "2" && mode.buttons.length === 3) {
          e.preventDefault();
          this.handleArcadeAnswer(1);
        } else if (e.key === "ArrowRight") {
          e.preventDefault();
          this.handleArcadeAnswer(mode.buttons.length - 1);
        } else if (e.key === "2" && mode.buttons.length === 2) {
          e.preventDefault();
          this.handleArcadeAnswer(1);
        } else if (e.key === "3" && mode.buttons.length === 3) {
          e.preventDefault();
          this.handleArcadeAnswer(2);
        }
        return;
      }

      if (e.key !== "Enter") return;
      const activeTag = document.activeElement ? document.activeElement.tagName : "";
      if (activeTag === "TEXTAREA" || activeTag === "BUTTON") return;

      if (this.currentView === "misiones") {
        const checkBtn = document.getElementById("btn-mission-check");
        const nextBtn = document.getElementById("btn-next-mission-q");
        if (checkBtn && !checkBtn.classList.contains("hidden") && !checkBtn.disabled) {
          e.preventDefault();
          checkBtn.click();
        } else if (nextBtn && !nextBtn.classList.contains("hidden")) {
          e.preventDefault();
          nextBtn.click();
        }
      } else if (this.currentView === "examen") {
        const activeView = document.getElementById("exam-active");
        if (activeView && !activeView.classList.contains("hidden")) {
          const nextBtn = document.getElementById("btn-exam-next");
          if (nextBtn) {
            e.preventDefault();
            nextBtn.click();
          }
        }
      }
    });
  }

  // ===========================================================================
  // UTILIDADES COMUNES DE FORMATO, NORMALIZACIÓN Y LECTURA DE PLANTILLAS
  // ===========================================================================
  escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  normalizeAnswerText(str) {
    if (!str || typeof str !== "string") return "";
    return str
      .toLowerCase()
      .trim()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/[.,;:¿?¡!«»"'()]/g, "")
      .replace(/\s+/g, " ");
  }

  // Convierte una plantilla con "{base|conTilde}" en tokens interactivos + texto
  parseAccentTemplate(template) {
    const tokens = [];
    const parts = [];
    const regex = /\{([^|}]+)\|([^}]+)\}/g;
    let lastIdx = 0;
    let match;
    while ((match = regex.exec(template)) !== null) {
      if (match.index > lastIdx) {
        parts.push({ type: "text", value: template.slice(lastIdx, match.index) });
      }
      const tokenIdx = tokens.length;
      const base = match[1];
      const accented = match[2];
      tokens.push({ base, accented, needsTilde: base !== accented });
      parts.push({ type: "token", tokenIdx });
      lastIdx = regex.lastIndex;
    }
    if (lastIdx < template.length) {
      parts.push({ type: "text", value: template.slice(lastIdx) });
    }
    return { tokens, parts };
  }

  // ===========================================================================
  // VISTA 1: INICIO (HOME)
  // ===========================================================================
  renderHome() {
    const totalMissions = this.data.missions.length;
    const completedCount = Object.keys(this.missionsState.completed).filter(k => this.missionsState.completed[k]).length;
    const pct = Math.round((completedCount / totalMissions) * 100);

    const progEl = document.getElementById("home-progress-text");
    const barEl = document.getElementById("home-progress-bar");
    if (progEl) progEl.textContent = `${completedCount} de ${totalMissions} misiones completadas (${pct}%)`;
    if (barEl) barEl.style.width = `${pct}%`;

    const badgesContainer = document.getElementById("home-badges-grid");
    if (badgesContainer) {
      badgesContainer.innerHTML = this.data.missions.map(m => {
        const isDone = !!this.missionsState.completed[m.id];
        return `
          <div class="p-3.5 rounded-2xl border-2 ${isDone ? 'bg-amber-50 border-amber-300 shadow-sm' : 'bg-slate-50 border-slate-200 opacity-60'} flex items-center gap-3 transition-all">
            <div class="w-10 h-10 rounded-xl ${isDone ? 'bg-amber-500 text-white' : 'bg-slate-200 text-slate-400'} flex items-center justify-center text-xl shrink-0">
              ${isDone ? m.icon : '🔒'}
            </div>
            <div>
              <p class="text-xs font-black text-slate-800 leading-tight">${m.badge}</p>
              <p class="text-[11px] font-semibold text-slate-500">${isDone ? '✨ Conseguida' : 'Pendiente'}</p>
            </div>
          </div>
        `;
      }).join("");
    }
  }

  // ===========================================================================
  // VISTA 2: MISIONES DIDÁCTICAS (5 TIPOS INTERACTIVOS + PISTAS)
  // ===========================================================================
  renderMissionsList() {
    const listContainer = document.getElementById("missions-list-container");
    const quizContainer = document.getElementById("mission-quiz-container");
    if (!listContainer || !quizContainer) return;

    listContainer.classList.remove("hidden");
    quizContainer.classList.add("hidden");

    listContainer.innerHTML = this.data.missions.map(m => {
      const isDone = !!this.missionsState.completed[m.id];
      return `
        <div class="card-playful p-6 flex flex-col md:flex-row md:items-center justify-between gap-4 hover:border-amber-300">
          <div class="flex items-start gap-4">
            <div class="w-14 h-14 rounded-2xl ${isDone ? 'bg-amber-500 text-white' : 'bg-amber-100 text-amber-700'} flex items-center justify-center text-2xl shrink-0 shadow-sm">
              ${m.icon}
            </div>
            <div>
              <div class="flex items-center gap-2 mb-1">
                <span class="text-xs font-black uppercase tracking-wider text-amber-700 bg-amber-50 px-2.5 py-0.5 rounded-full">
                  Misión ${m.id}
                </span>
                ${isDone ? '<span class="text-xs font-black text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded-full">✓ Superada</span>' : ''}
              </div>
              <h3 class="text-base sm:text-lg font-black text-slate-900">${m.title}</h3>
              <p class="text-xs sm:text-sm text-slate-500 font-semibold mt-1">${m.description}</p>
            </div>
          </div>
          <button onclick="app.startMission(${m.id})" class="btn-bounce px-5 py-2.5 rounded-xl font-black text-sm text-white bg-amber-600 hover:bg-amber-700 shadow-md shrink-0 flex items-center justify-center gap-2">
            <span>${isDone ? 'Repetir' : 'Comenzar'}</span>
            <span>🚀</span>
          </button>
        </div>
      `;
    }).join("");
  }

  startMission(missionId) {
    const mission = this.data.missions.find(m => m.id === missionId);
    if (!mission) return;

    this.missionsState.currentMissionId = missionId;
    this.missionsState.currentQuestionIndex = 0;
    this.missionsState.score = 0;
    this.missionsState.currentAnswer = null;
    this.missionsState.answered = false;

    const listContainer = document.getElementById("missions-list-container");
    const quizContainer = document.getElementById("mission-quiz-container");
    if (listContainer) listContainer.classList.add("hidden");
    if (quizContainer) quizContainer.classList.remove("hidden");

    this.renderMissionQuestion();
  }

  initMissionAnswerState(q) {
    this.missionsState.answered = false;
    if (q.type === "tap_words" || q.type === "accent_grid") {
      this.missionsState.currentAnswer = new Array(q.words.length).fill(false);
    } else if (q.type === "accent_text") {
      const parsed = this.parseAccentTemplate(q.template);
      this.missionsState.currentAnswer = new Array(parsed.tokens.length).fill(false);
    } else if (q.type === "classify_row") {
      this.missionsState.currentAnswer = new Array(q.items.length).fill("");
    } else if (q.type === "input") {
      this.missionsState.currentAnswer = "";
    } else {
      this.missionsState.currentAnswer = null;
    }
  }

  renderMissionQuestion() {
    const mission = this.data.missions.find(m => m.id === this.missionsState.currentMissionId);
    const qIndex = this.missionsState.currentQuestionIndex;
    const q = mission.questions[qIndex];
    const totalQ = mission.questions.length;

    if (!this.missionsState.answered && this.missionsState.currentAnswer === null) {
      this.initMissionAnswerState(q);
    }

    const quizContainer = document.getElementById("mission-quiz-container");
    if (!quizContainer) return;

    let bodyHtml = "";
    let needsCheckButton = false;

    if (q.type === "input") {
      needsCheckButton = true;
      bodyHtml = `
        <div class="space-y-4 mb-6">
          <div class="p-5 bg-slate-50 rounded-2xl border-2 border-amber-100 space-y-3">
            <label for="mission-text-input" class="block text-xs font-black uppercase tracking-wider text-slate-600">
              Escribe tu respuesta:
            </label>
            <div class="flex flex-col sm:flex-row gap-3">
              <input type="text" id="mission-text-input" placeholder="${this.escapeHtml(q.placeholder || 'Escribe aquí...')}" class="flex-1 px-4 py-3 rounded-xl border-2 border-slate-200 focus:border-amber-600 focus:ring-4 focus:ring-amber-100 text-slate-900 font-black text-base bg-white" autocomplete="off" autocapitalize="none" spellcheck="false">
              <button type="button" id="btn-mission-check" onclick="app.checkMissionChallenge()" class="btn-bounce px-6 py-3 rounded-xl font-black text-sm text-white bg-amber-600 hover:bg-amber-700 shadow-md shrink-0">
                Comprobar ✓
              </button>
            </div>
            ${q.hint ? `
              <div>
                <button type="button" onclick="app.toggleMissionHint()" class="text-xs font-black text-amber-800 hover:text-amber-900 flex items-center gap-1">
                  <span>💡</span> <span>Ver pista</span>
                </button>
                <div id="mission-hint-box" class="hidden mt-2 p-3 rounded-xl bg-amber-50 border border-amber-200 text-xs font-semibold text-amber-900">
                  💡 <strong>Pista:</strong> ${q.hint}
                </div>
              </div>
            ` : ''}
          </div>
        </div>
      `;
    } else if (q.type === "tap_words") {
      needsCheckButton = true;
      const sel = this.missionsState.currentAnswer || [];
      bodyHtml = `
        <div class="space-y-4 mb-6">
          <div class="p-5 bg-slate-50 rounded-2xl border-2 border-amber-100">
            <p class="text-xs font-bold text-slate-500 mb-3">Pulsa sobre las palabras correctas y después haz clic en «Comprobar ✓»:</p>
            <div class="flex flex-wrap gap-2.5" id="mission-tap-words">
              ${q.words.map((w, idx) => `
                <button type="button" id="m-tap-${idx}" onclick="app.toggleMissionWord(${idx})" class="word-toggle-btn ${sel[idx] ? 'selected' : ''}">
                  <span>${w.word}</span>
                </button>
              `).join("")}
            </div>
          </div>
          <div class="flex justify-end">
            <button type="button" id="btn-mission-check" onclick="app.checkMissionChallenge()" class="btn-bounce px-6 py-2.5 rounded-xl font-black text-sm text-white bg-amber-600 hover:bg-amber-700 shadow-md">
              Comprobar ✓
            </button>
          </div>
        </div>
      `;
    } else if (q.type === "accent_grid") {
      needsCheckButton = true;
      const sel = this.missionsState.currentAnswer || [];
      bodyHtml = `
        <div class="space-y-4 mb-6">
          <div class="p-5 bg-slate-50 rounded-2xl border-2 border-amber-100">
            <p class="text-xs font-bold text-slate-500 mb-3">Toca cada palabra que necesite tilde para añadírsela (puedes volver a tocar para quitarla):</p>
            <div class="grid grid-cols-2 sm:grid-cols-4 gap-2.5" id="mission-accent-grid">
              ${q.words.map((w, idx) => `
                <button type="button" id="m-grid-${idx}" onclick="app.toggleMissionWord(${idx})" class="word-toggle-btn ${sel[idx] ? 'selected' : ''}">
                  <span>${sel[idx] ? w.accented : w.base}</span>
                </button>
              `).join("")}
            </div>
          </div>
          <div class="flex justify-end">
            <button type="button" id="btn-mission-check" onclick="app.checkMissionChallenge()" class="btn-bounce px-6 py-2.5 rounded-xl font-black text-sm text-white bg-amber-600 hover:bg-amber-700 shadow-md">
              Comprobar ✓
            </button>
          </div>
        </div>
      `;
    } else if (q.type === "accent_text") {
      needsCheckButton = true;
      const parsed = this.parseAccentTemplate(q.template);
      const sel = this.missionsState.currentAnswer || [];
      const htmlPara = parsed.parts.map(p => {
        if (p.type === "text") return `<span>${p.value}</span>`;
        const tok = parsed.tokens[p.tokenIdx];
        const isOn = !!sel[p.tokenIdx];
        return `<button type="button" id="m-tok-${p.tokenIdx}" onclick="app.toggleMissionAccentToken(${p.tokenIdx})" class="accent-token ${isOn ? 'selected' : ''}">${isOn ? tok.accented : tok.base}</button>`;
      }).join("");
      bodyHtml = `
        <div class="space-y-4 mb-6">
          <div class="p-5 sm:p-6 bg-slate-50 rounded-2xl border-2 border-amber-100">
            <p class="text-xs font-bold text-slate-500 mb-3">Haz clic sobre las palabras marcadas a las que les falta la tilde:</p>
            <p class="text-base sm:text-lg leading-loose text-slate-800">${htmlPara}</p>
          </div>
          <div class="flex justify-end">
            <button type="button" id="btn-mission-check" onclick="app.checkMissionChallenge()" class="btn-bounce px-6 py-2.5 rounded-xl font-black text-sm text-white bg-amber-600 hover:bg-amber-700 shadow-md">
              Comprobar ✓
            </button>
          </div>
        </div>
      `;
    } else if (q.type === "classify_row") {
      needsCheckButton = true;
      const ans = this.missionsState.currentAnswer || [];
      bodyHtml = `
        <div class="space-y-3 mb-6">
          ${q.items.map((item, idx) => `
            <div class="p-4 bg-white rounded-2xl border-2 border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <span class="text-sm font-bold text-slate-900">${item.name}</span>
              <div class="flex flex-wrap gap-1.5" id="m-row-btns-${idx}">
                ${q.quickOptions.map(opt => {
                  const active = this.normalizeAnswerText(ans[idx] || "") === this.normalizeAnswerText(opt);
                  return `<button type="button" onclick="app.selectMissionRow(${idx}, '${opt.replace(/'/g, "\\'")}')" class="classify-btn ${active ? 'selected' : ''}">${opt}</button>`;
                }).join("")}
              </div>
            </div>
          `).join("")}
          <div class="flex justify-end pt-2">
            <button type="button" id="btn-mission-check" onclick="app.checkMissionChallenge()" class="btn-bounce px-6 py-2.5 rounded-xl font-black text-sm text-white bg-amber-600 hover:bg-amber-700 shadow-md">
              Comprobar ✓
            </button>
          </div>
        </div>
      `;
    } else {
      // multiple_choice
      bodyHtml = `
        <div class="space-y-3 mb-6" id="mission-options">
          ${q.options.map((opt, i) => `
            <button onclick="app.answerMissionQuestion(${i})" class="w-full quiz-option-btn" id="m-opt-${i}">
              <span class="w-7 h-7 rounded-lg bg-slate-100 font-black text-xs flex items-center justify-center text-slate-700 shrink-0">
                ${String.fromCharCode(65 + i)}
              </span>
              <span class="flex-1">${opt}</span>
            </button>
          `).join("")}
        </div>
      `;
    }

    const typeLabels = {
      input: "✍️ Respuesta escrita",
      tap_words: "🔍 Caza de palabras",
      accent_grid: "⚖️ Poner tildes",
      accent_text: "📝 Corregir texto",
      classify_row: "🏷️ Relacionar y clasificar",
      multiple_choice: "🎯 Razonamiento"
    };

    quizContainer.innerHTML = `
      <div class="card-playful p-6 sm:p-8 animate-pop">
        <div class="flex items-center justify-between border-b border-slate-200 pb-3 mb-6">
          <div class="flex items-center gap-2 flex-wrap">
            <span class="text-xs font-black uppercase tracking-wider text-amber-700 bg-amber-50 px-2.5 py-1 rounded-md">
              Misión ${mission.id}
            </span>
            <span class="text-xs font-bold text-slate-500">${typeLabels[q.type] || mission.badge}</span>
          </div>
          <span class="text-sm font-black text-slate-700 bg-slate-100 px-3 py-1 rounded-full shrink-0">
            Pregunta ${qIndex + 1} / ${totalQ}
          </span>
        </div>

        <h3 class="text-lg sm:text-xl font-black text-slate-900 leading-snug mb-3">
          ${q.question}
        </h3>
        <button type="button" onclick="app.speakCurrentMissionQuestion()" class="text-xs text-amber-700 hover:text-amber-900 font-bold mb-6 flex items-center gap-1">
          🗣️ Escuchar en voz alta
        </button>

        ${bodyHtml}

        <div id="mission-feedback" class="hidden p-4 rounded-2xl mb-6"></div>

        <div class="flex items-center justify-between pt-4 border-t border-slate-200">
          <button onclick="app.renderMissionsList()" class="px-4 py-2 rounded-xl text-sm font-bold text-slate-600 hover:bg-slate-100 transition-colors">
            ⬅️ Volver a Misiones
          </button>
          <button onclick="app.nextMissionQuestion()" id="btn-next-mission-q" class="hidden btn-bounce px-6 py-2.5 rounded-xl font-black text-sm text-white bg-amber-600 hover:bg-amber-700 shadow-md">
            ${qIndex === totalQ - 1 ? 'Finalizar Misión 🏅' : 'Siguiente ➡️'}
          </button>
        </div>
      </div>
    `;

    if (needsCheckButton && q.type === "input") {
      const inp = document.getElementById("mission-text-input");
      if (inp) inp.focus();
    }

    if (this.voiceEnabled && window.soundManager) {
      window.soundManager.speak(q.question);
    }
  }

  toggleMissionHint() {
    const box = document.getElementById("mission-hint-box");
    if (box) {
      box.classList.toggle("hidden");
      if (window.soundManager) window.soundManager.playClick();
    }
  }

  toggleMissionWord(idx) {
    if (this.missionsState.answered) return;
    const mission = this.data.missions.find(m => m.id === this.missionsState.currentMissionId);
    const q = mission.questions[this.missionsState.currentQuestionIndex];
    const sel = this.missionsState.currentAnswer;
    sel[idx] = !sel[idx];
    if (window.soundManager) window.soundManager.playClick();

    if (q.type === "tap_words") {
      const btn = document.getElementById(`m-tap-${idx}`);
      if (btn) btn.classList.toggle("selected", sel[idx]);
    } else if (q.type === "accent_grid") {
      const btn = document.getElementById(`m-grid-${idx}`);
      if (btn) {
        btn.classList.toggle("selected", sel[idx]);
        btn.innerHTML = `<span>${sel[idx] ? q.words[idx].accented : q.words[idx].base}</span>`;
      }
    }
  }

  toggleMissionAccentToken(tokIdx) {
    if (this.missionsState.answered) return;
    const mission = this.data.missions.find(m => m.id === this.missionsState.currentMissionId);
    const q = mission.questions[this.missionsState.currentQuestionIndex];
    const parsed = this.parseAccentTemplate(q.template);
    const sel = this.missionsState.currentAnswer;
    sel[tokIdx] = !sel[tokIdx];
    if (window.soundManager) window.soundManager.playClick();

    const btn = document.getElementById(`m-tok-${tokIdx}`);
    if (btn) {
      btn.classList.toggle("selected", sel[tokIdx]);
      btn.textContent = sel[tokIdx] ? parsed.tokens[tokIdx].accented : parsed.tokens[tokIdx].base;
    }
  }

  selectMissionRow(rowIdx, opt) {
    if (this.missionsState.answered) return;
    this.missionsState.currentAnswer[rowIdx] = opt;
    if (window.soundManager) window.soundManager.playClick();
    const wrap = document.getElementById(`m-row-btns-${rowIdx}`);
    if (wrap) {
      wrap.querySelectorAll("button").forEach(btn => {
        const isMatch = this.normalizeAnswerText(btn.textContent) === this.normalizeAnswerText(opt);
        btn.classList.toggle("selected", isMatch);
      });
    }
  }

  checkMissionChallenge() {
    if (this.missionsState.answered) return;
    const mission = this.data.missions.find(m => m.id === this.missionsState.currentMissionId);
    const q = mission.questions[this.missionsState.currentQuestionIndex];
    let isCorrect = false;
    let expectedHint = "";

    if (q.type === "input") {
      const inputEl = document.getElementById("mission-text-input");
      if (!inputEl) return;
      const val = this.normalizeAnswerText(inputEl.value);
      isCorrect = q.accepted.some(acc => this.normalizeAnswerText(acc) === val);
      expectedHint = q.accepted[0];
      inputEl.disabled = true;
      inputEl.classList.add(isCorrect ? "border-emerald-500" : "border-rose-400");
    } else if (q.type === "tap_words") {
      const sel = this.missionsState.currentAnswer || [];
      isCorrect = q.words.every((w, idx) => !!sel[idx] === !!w.isTarget);
      q.words.forEach((w, idx) => {
        const btn = document.getElementById(`m-tap-${idx}`);
        if (!btn) return;
        btn.disabled = true;
        btn.classList.remove("selected");
        if (w.isTarget && sel[idx]) btn.classList.add("correct-hit");
        else if (!w.isTarget && sel[idx]) btn.classList.add("wrong-hit");
        else if (w.isTarget && !sel[idx]) btn.classList.add("missed-hit");
      });
    } else if (q.type === "accent_grid") {
      const sel = this.missionsState.currentAnswer || [];
      isCorrect = q.words.every((w, idx) => !!sel[idx] === !!w.needsTilde);
      q.words.forEach((w, idx) => {
        const btn = document.getElementById(`m-grid-${idx}`);
        if (!btn) return;
        btn.disabled = true;
        btn.classList.remove("selected");
        btn.innerHTML = `<span>${w.accented}</span>`;
        if (w.needsTilde && sel[idx]) btn.classList.add("correct-hit");
        else if (!w.needsTilde && sel[idx]) btn.classList.add("wrong-hit");
        else if (w.needsTilde && !sel[idx]) btn.classList.add("missed-hit");
      });
    } else if (q.type === "accent_text") {
      const parsed = this.parseAccentTemplate(q.template);
      const sel = this.missionsState.currentAnswer || [];
      isCorrect = parsed.tokens.every((t, idx) => !!sel[idx] === !!t.needsTilde);
      parsed.tokens.forEach((t, idx) => {
        const btn = document.getElementById(`m-tok-${idx}`);
        if (!btn) return;
        btn.disabled = true;
        btn.classList.remove("selected");
        btn.textContent = t.accented;
        if (t.needsTilde && sel[idx]) btn.classList.add("correct-hit");
        else if (!t.needsTilde && sel[idx]) btn.classList.add("wrong-hit");
        else if (t.needsTilde && !sel[idx]) btn.classList.add("missed-hit");
      });
    } else if (q.type === "classify_row") {
      const ans = this.missionsState.currentAnswer || [];
      isCorrect = q.items.every((it, idx) => {
        const val = this.normalizeAnswerText(ans[idx] || "");
        return it.accepted.some(acc => this.normalizeAnswerText(acc) === val);
      });
      q.items.forEach((_, idx) => {
        const wrap = document.getElementById(`m-row-btns-${idx}`);
        if (wrap) wrap.querySelectorAll("button").forEach(b => { b.disabled = true; });
      });
    }

    const checkBtn = document.getElementById("btn-mission-check");
    if (checkBtn) {
      checkBtn.disabled = true;
      checkBtn.classList.add("opacity-50", "cursor-not-allowed");
    }

    this.missionsState.answered = true;
    this.showMissionFeedback(isCorrect, q.explanation, expectedHint);
  }

  answerMissionQuestion(chosenIdx) {
    if (this.missionsState.answered) return;
    this.missionsState.answered = true;
    const mission = this.data.missions.find(m => m.id === this.missionsState.currentMissionId);
    const q = mission.questions[this.missionsState.currentQuestionIndex];
    const isCorrect = (chosenIdx === q.correct);

    q.options.forEach((_, i) => {
      const btn = document.getElementById(`m-opt-${i}`);
      if (btn) {
        btn.disabled = true;
        if (i === q.correct) btn.classList.add("correct");
        else if (i === chosenIdx) btn.classList.add("incorrect");
      }
    });

    this.showMissionFeedback(isCorrect, q.explanation);
  }

  showMissionFeedback(isCorrect, explanation, expectedText) {
    const fb = document.getElementById("mission-feedback");
    if (isCorrect) {
      this.missionsState.score++;
      this.addStars(2);
      if (window.soundManager) window.soundManager.playCorrect();
      fb.className = "p-4 rounded-2xl mb-6 bg-emerald-50 border-2 border-emerald-200 text-emerald-900";
      fb.innerHTML = `
        <div class="flex items-start gap-3">
          <span class="text-2xl">🌟</span>
          <div>
            <p class="font-black text-sm text-emerald-800">¡Correcto, ${this.escapeHtml(this.studentName)}! +2 estrellas ⭐</p>
            <p class="text-xs mt-1 font-semibold">${explanation}</p>
          </div>
        </div>
      `;
    } else {
      if (window.soundManager) window.soundManager.playError();
      fb.className = "p-4 rounded-2xl mb-6 bg-rose-50 border-2 border-rose-200 text-rose-900";
      fb.innerHTML = `
        <div class="flex items-start gap-3">
          <span class="text-2xl">💡</span>
          <div>
            <p class="font-black text-sm text-rose-800">¡Casi! ${expectedText ? `Respuesta esperada: «${expectedText}».` : 'Vamos a aprender el porqué:'}</p>
            <p class="text-xs mt-1 font-semibold">${explanation}</p>
          </div>
        </div>
      `;
    }
    fb.classList.remove("hidden");

    if (this.voiceEnabled && window.soundManager) {
      window.soundManager.speak(isCorrect ? "¡Muy bien! " + explanation : "Atención. " + explanation);
    }

    const nextBtn = document.getElementById("btn-next-mission-q");
    if (nextBtn) nextBtn.classList.remove("hidden");
  }

  nextMissionQuestion() {
    const mission = this.data.missions.find(m => m.id === this.missionsState.currentMissionId);
    this.missionsState.currentQuestionIndex++;
    this.missionsState.currentAnswer = null;
    this.missionsState.answered = false;

    if (this.missionsState.currentQuestionIndex < mission.questions.length) {
      this.renderMissionQuestion();
    } else {
      this.finishMission(mission);
    }
  }

  finishMission(mission) {
    const quizContainer = document.getElementById("mission-quiz-container");
    const score = this.missionsState.score;
    const total = mission.questions.length;
    const passed = score >= 3;

    if (passed) {
      this.missionsState.completed[mission.id] = true;
      this.addStars(5);
      this.saveState();
      this.launchConfetti({ particleCount: 80, spread: 60, origin: { y: 0.6 } });
      if (window.soundManager) window.soundManager.playSuccess();
    }

    quizContainer.innerHTML = `
      <div class="card-playful p-8 text-center max-w-xl mx-auto animate-pop">
        <div class="w-20 h-20 mx-auto rounded-3xl ${passed ? 'bg-amber-100 text-amber-600' : 'bg-slate-100 text-slate-600'} flex items-center justify-center text-4xl mb-4 shadow-inner">
          ${passed ? '🏆' : '💪'}
        </div>
        <h2 class="text-2xl font-black text-slate-900 mb-2">
          ${passed ? '¡Misión Superada con Éxito!' : '¡Buen entrenamiento, ' + this.escapeHtml(this.studentName) + '!'}
        </h2>
        <p class="text-sm text-slate-600 mb-6">
          Has acertado <strong>${score} de ${total}</strong> retos conceptuales.
          ${passed ? `<br>Has desbloqueado la medalla: <strong class="text-amber-700">«${mission.badge}»</strong> y ganado 5 estrellas bonus ⭐` : '<br>Repasa los conceptos y vuelve a intentarlo para conseguir tu medalla.'}
        </p>

        <div class="flex flex-col sm:flex-row items-center justify-center gap-3">
          <button onclick="app.startMission(${mission.id})" class="w-full sm:w-auto px-5 py-2.5 rounded-xl font-extrabold text-sm text-amber-700 bg-amber-50 hover:bg-amber-100 transition-colors">
            Repetir para mejorar 🔄
          </button>
          <button onclick="app.renderMissionsList()" class="w-full sm:w-auto btn-bounce px-6 py-2.5 rounded-xl font-extrabold text-sm text-white bg-amber-600 hover:bg-amber-700 shadow-md">
            Ver todas las misiones 🗺️
          </button>
        </div>
      </div>
    `;
  }

  // ===========================================================================
  // VISTA 3: SIMULADOR DE EXAMEN (Prueba A Competencial y Prueba B Curricular)
  // ===========================================================================
  startExam(examKey) {
    const examData = this.data.exams[examKey];
    if (!examData) return;

    this.examState.activeExamId = examKey;
    this.examState.currentQuestionIndex = 0;
    this.examState.contextOpen = true;
    this.examState.answers = examData.questions.map(q => this.createEmptyExamAnswer(q));
    this.examState.finished = false;
    this.activeBlankIndex = 0;
    this.activeTextInputIndex = 0;

    const selectorView = document.getElementById("exam-selector");
    const activeView = document.getElementById("exam-active");
    const resultsView = document.getElementById("exam-results");

    if (selectorView) selectorView.classList.add("hidden");
    if (resultsView) resultsView.classList.add("hidden");
    if (activeView) activeView.classList.remove("hidden");

    this.renderExamQuestion();
  }

  createEmptyExamAnswer(q) {
    if (q.type === "fill_blanks") return new Array(q.blanks.length).fill("");
    if (q.type === "classify_inputs") return new Array(q.items.length).fill("");
    if (q.type === "text_input") return new Array(q.inputs ? q.inputs.length : 1).fill("");
    if (q.type === "tap_words" || q.type === "accent_grid") return new Array(q.words.length).fill(false);
    if (q.type === "accent_text") {
      const parsed = this.parseAccentTemplate(q.template);
      return new Array(parsed.tokens.length).fill(false);
    }
    if (q.type === "prefix_produce") return q.groups.map(() => ["", ""]);
    if (q.type === "unique_list_input") return new Array(q.count || 3).fill("");
    if (q.type === "ad_complete") return { features: "", slogan: "" };
    return null;
  }

  toggleExamContext() {
    this.examState.contextOpen = !this.examState.contextOpen;
    const body = document.getElementById("exam-context-body");
    const btn = document.getElementById("btn-toggle-context");
    if (body) body.classList.toggle("hidden", !this.examState.contextOpen);
    if (btn) btn.textContent = this.examState.contextOpen ? "Ocultar lectura ▲" : "Mostrar lectura ▼";
  }

  renderExamQuestion() {
    const exam = this.data.exams[this.examState.activeExamId];
    const qIndex = this.examState.currentQuestionIndex;
    const q = exam.questions[qIndex];
    const totalQ = exam.questions.length;
    const currentAns = this.examState.answers[qIndex];

    const container = document.getElementById("exam-question-card");
    if (!container) return;

    // En la P1 del examen competencial mostramos el texto abierto; en P2-P10 disponible al instante
    const shouldShowOpen = (qIndex === 0) ? this.examState.contextOpen : false;
    if (qIndex > 0 && this.examState.contextOpen && qIndex === 1) {
      // Colapsar por defecto al pasar de P1 a P2 para comodidad, manteniendo botón accesible
      this.examState.contextOpen = false;
    }

    let bodyHtml = "";

    // 1. FILL BLANKS
    if (q.type === "fill_blanks") {
      let sentenceHtml = q.template;
      q.blanks.forEach((b, bIdx) => {
        const val = (Array.isArray(currentAns) && currentAns[bIdx]) ? currentAns[bIdx] : "";
        const inputHtml = `<input type="text" id="blank-${bIdx}" data-blank-idx="${bIdx}" value="${this.escapeHtml(val)}" placeholder="${this.escapeHtml(b.placeholder || '...')}" oninput="app.recordBlankInput(${bIdx}, this.value)" onfocus="app.setActiveBlank(${bIdx})" class="input-fill-blank ${val ? 'filled' : ''}" autocomplete="off" autocapitalize="none" spellcheck="false">`;
        sentenceHtml = sentenceHtml.replace(`{${bIdx}}`, inputHtml);
      });

      const wordBankHtml = q.wordBank ? `
        <div class="mt-6 p-4 rounded-2xl bg-amber-50/80 border border-amber-200">
          <p class="text-xs font-black text-amber-900 mb-2.5 flex items-center gap-1.5">
            <span>💡</span> <span>Banco de palabras (escribe o haz clic para insertar en el hueco activo):</span>
          </p>
          <div class="flex flex-wrap gap-2">
            ${q.wordBank.map(w => `
              <button type="button" onclick="app.insertWordToBlank('${w.replace(/'/g, "\\'")}')" class="word-chip">
                <span>✏️</span> <span>${w}</span>
              </button>
            `).join("")}
          </div>
        </div>
      ` : "";

      bodyHtml = `
        <div class="space-y-4 mb-8">
          <div class="p-5 sm:p-6 bg-slate-50 rounded-2xl border-2 border-amber-100">
            <p class="text-base sm:text-lg leading-loose text-slate-800">${sentenceHtml}</p>
          </div>
          ${wordBankHtml}
        </div>
      `;
    }
    // 2. TEXT INPUT (soporta quickOptions por campo sin chivatazos)
    else if (q.type === "text_input") {
      const inputs = q.inputs || [{ label: "Tu respuesta", placeholder: q.placeholder || "Escribe aquí...", accepted: q.accepted }];

      const inputsHtml = inputs.map((inp, iIdx) => {
        const val = (Array.isArray(currentAns) && currentAns[iIdx]) ? currentAns[iIdx] : "";
        const quickHtml = Array.isArray(inp.quickOptions) ? `
          <div class="flex flex-wrap gap-1.5 pt-1" id="text-quick-${iIdx}">
            ${inp.quickOptions.map(opt => {
              const isSel = this.normalizeAnswerText(val) === this.normalizeAnswerText(opt);
              return `<button type="button" onclick="app.quickFillTextInput(${iIdx}, '${opt.replace(/'/g, "\\'")}')" class="classify-btn ${isSel ? 'selected' : ''}">${opt}</button>`;
            }).join("")}
          </div>
        ` : "";
        return `
          <div class="space-y-1.5 bg-white p-4 rounded-xl border border-slate-200">
            <label class="block text-xs font-black uppercase tracking-wider text-slate-700">${inp.label}:</label>
            <input type="text" id="text-input-${iIdx}" data-text-idx="${iIdx}" value="${this.escapeHtml(val)}" placeholder="${this.escapeHtml(inp.placeholder || 'Escribe tu respuesta...')}" oninput="app.recordTextInput(${iIdx}, this.value)" onfocus="app.setActiveTextInput(${iIdx})" class="w-full px-4 py-2.5 rounded-xl border-2 border-slate-200 focus:border-amber-600 focus:ring-4 focus:ring-amber-100 text-slate-900 font-bold text-sm sm:text-base bg-white" autocomplete="off" autocapitalize="none" spellcheck="false">
            ${quickHtml}
          </div>
        `;
      }).join("");

      const wordBankHtml = q.wordBank ? `
        <div class="mt-4 p-4 rounded-2xl bg-amber-50/80 border border-amber-200">
          <p class="text-xs font-black text-amber-900 mb-2.5 flex items-center gap-1.5">
            <span>💡</span> <span>Palabras de ayuda:</span>
          </p>
          <div class="flex flex-wrap gap-2">
            ${q.wordBank.map(w => `
              <button type="button" onclick="app.insertWordToTextInput('${w.replace(/'/g, "\\'")}')" class="word-chip">
                <span>✍️</span> <span>${w}</span>
              </button>
            `).join("")}
          </div>
        </div>
      ` : "";

      bodyHtml = `
        <div class="space-y-4 mb-8">
          <div class="p-4 sm:p-5 bg-slate-50 rounded-2xl border-2 border-amber-100 space-y-3">
            ${inputsHtml}
          </div>
          ${wordBankHtml}
        </div>
      `;
    }
    // 3. CLASSIFY INPUTS (botones rápidos clicables + escritura)
    else if (q.type === "classify_inputs") {
      const itemsHtml = q.items.map((item, itemIdx) => {
        const val = (Array.isArray(currentAns) && currentAns[itemIdx]) ? currentAns[itemIdx] : "";
        const quickHtml = Array.isArray(q.quickOptions) ? `
          <div class="flex flex-wrap items-center gap-1.5 shrink-0" id="classify-quick-${itemIdx}">
            ${q.quickOptions.map(opt => {
              const isSel = this.normalizeAnswerText(val) === this.normalizeAnswerText(opt);
              return `<button type="button" onclick="app.quickClassify(${itemIdx}, '${opt.replace(/'/g, "\\'")}')" class="classify-btn ${isSel ? 'selected' : ''}">${opt}</button>`;
            }).join("")}
          </div>
        ` : "";
        return `
          <div class="p-4 bg-white rounded-2xl border-2 border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:border-amber-300 transition-colors">
            <span class="text-sm sm:text-base font-bold text-slate-900 flex-1">${item.name}</span>
            <div class="flex flex-wrap items-center gap-2">
              <input type="text" id="classify-input-${itemIdx}" value="${this.escapeHtml(val)}" placeholder="${this.escapeHtml(item.placeholder || 'Escribe...')}" oninput="app.recordClassifyInput(${itemIdx}, this.value)" class="input-fill-blank ${val ? 'filled' : ''} text-xs sm:text-sm min-w-[160px]" autocomplete="off" autocapitalize="none" spellcheck="false">
              ${quickHtml}
            </div>
          </div>
        `;
      }).join("");

      bodyHtml = `<div class="space-y-3 mb-8">${itemsHtml}</div>`;
    }
    // 4. TAP WORDS (Caza de palabras con prefijo vs trampa)
    else if (q.type === "tap_words") {
      const sel = Array.isArray(currentAns) ? currentAns : [];
      bodyHtml = `
        <div class="p-5 sm:p-6 bg-slate-50 rounded-2xl border-2 border-amber-100 mb-8">
          <p class="text-xs font-bold text-slate-500 mb-3">Toca para seleccionar o desmarcar:</p>
          <div class="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
            ${q.words.map((w, idx) => `
              <button type="button" id="exam-tap-${idx}" onclick="app.toggleExamWord(${idx})" class="word-toggle-btn ${sel[idx] ? 'selected' : ''}">
                <span>${w.word}</span>
              </button>
            `).join("")}
          </div>
        </div>
      `;
    }
    // 5. ACCENT GRID (Cuadrícula de 12 palabras sin tilde inicial)
    else if (q.type === "accent_grid") {
      const sel = Array.isArray(currentAns) ? currentAns : [];
      bodyHtml = `
        <div class="p-5 sm:p-6 bg-slate-50 rounded-2xl border-2 border-amber-100 mb-8">
          <p class="text-xs font-bold text-slate-500 mb-3">Toca cada palabra que DEBA llevar tilde para ponérsela (toca de nuevo para quitarla):</p>
          <div class="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
            ${q.words.map((w, idx) => `
              <button type="button" id="exam-grid-${idx}" onclick="app.toggleExamWord(${idx})" class="word-toggle-btn ${sel[idx] ? 'selected' : ''}">
                <span>${sel[idx] ? w.accented : w.base}</span>
              </button>
            `).join("")}
          </div>
        </div>
      `;
    }
    // 6. ACCENT TEXT (Corregir párrafo poniendo tildes que faltan)
    else if (q.type === "accent_text") {
      const parsed = this.parseAccentTemplate(q.template);
      const sel = Array.isArray(currentAns) ? currentAns : [];
      const htmlPara = parsed.parts.map(p => {
        if (p.type === "text") return `<span>${p.value}</span>`;
        const tok = parsed.tokens[p.tokenIdx];
        const isOn = !!sel[p.tokenIdx];
        return `<button type="button" id="exam-tok-${p.tokenIdx}" onclick="app.toggleExamAccentToken(${p.tokenIdx})" class="accent-token ${isOn ? 'selected' : ''}">${isOn ? tok.accented : tok.base}</button>`;
      }).join("");
      bodyHtml = `
        <div class="p-5 sm:p-6 bg-slate-50 rounded-2xl border-2 border-amber-100 mb-8">
          <p class="text-xs font-bold text-slate-500 mb-3">Haz clic en las palabras a las que les falta la tilde (¡no marques las palabras trampa!):</p>
          <p class="text-base sm:text-lg leading-loose text-slate-800">${htmlPara}</p>
        </div>
      `;
    }
    // 7. PREFIX PRODUCE (Producción abierta de 2 palabras por prefijo)
    else if (q.type === "prefix_produce") {
      const ans = Array.isArray(currentAns) ? currentAns : q.groups.map(() => ["", ""]);
      bodyHtml = `
        <div class="space-y-4 mb-8">
          ${q.groups.map((grp, gIdx) => `
            <div class="p-4 sm:p-5 bg-slate-50 rounded-2xl border-2 border-amber-100 space-y-3">
              <span class="inline-block text-xs font-black uppercase tracking-wider text-amber-800 bg-amber-100 px-3 py-1 rounded-full">
                ${grp.label}
              </span>
              <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
                ${[0, 1].map(wIdx => `
                  <input type="text" value="${this.escapeHtml((ans[gIdx] && ans[gIdx][wIdx]) || '')}" placeholder="Palabra ${wIdx + 1} con ${grp.prefix}-..." oninput="app.recordPrefixProduce(${gIdx}, ${wIdx}, this.value)" class="w-full px-4 py-2.5 rounded-xl border-2 border-slate-200 focus:border-amber-600 focus:ring-4 focus:ring-amber-100 text-slate-900 font-bold text-sm bg-white" autocomplete="off" autocapitalize="none" spellcheck="false">
                `).join("")}
              </div>
            </div>
          `).join("")}
        </div>
      `;
    }
    // 8. UNIQUE LIST INPUT (3 obras narrativas en cualquier orden)
    else if (q.type === "unique_list_input") {
      const ans = Array.isArray(currentAns) ? currentAns : new Array(q.count || 3).fill("");
      bodyHtml = `
        <div class="p-5 sm:p-6 bg-slate-50 rounded-2xl border-2 border-amber-100 space-y-3 mb-8">
          <div class="grid grid-cols-1 sm:grid-cols-3 gap-3">
            ${ans.map((val, idx) => `
              <div>
                <label class="block text-xs font-black uppercase text-slate-600 mb-1">Tipo ${idx + 1}:</label>
                <input type="text" value="${this.escapeHtml(val)}" placeholder="${this.escapeHtml(q.placeholder || 'Tipo...')}" oninput="app.recordUniqueListInput(${idx}, this.value)" class="w-full px-4 py-2.5 rounded-xl border-2 border-slate-200 focus:border-amber-600 focus:ring-4 focus:ring-amber-100 text-slate-900 font-bold text-sm bg-white" autocomplete="off" autocapitalize="none" spellcheck="false">
              </div>
            `).join("")}
          </div>
        </div>
      `;
    }
    // 9. AD COMPLETE (Completar anuncio publicitario)
    else if (q.type === "ad_complete") {
      const ans = currentAns || { features: "", slogan: "" };
      bodyHtml = `
        <div class="p-5 sm:p-6 bg-gradient-to-b from-amber-50 to-orange-50 rounded-2xl border-2 border-amber-300 space-y-4 mb-8">
          <div class="text-center border-b border-amber-200 pb-3">
            <h4 class="text-xl font-black text-slate-900">${q.adTitle}</h4>
            <p class="text-xs font-bold text-amber-800">${q.adSubtitle}</p>
          </div>
          <div>
            <label class="block text-xs font-black uppercase tracking-wider text-slate-700 mb-1.5">${q.featuresLabel}</label>
            <textarea rows="3" placeholder="${this.escapeHtml(q.featuresPlaceholder)}" oninput="app.recordAdInput('features', this.value)" class="w-full px-4 py-3 rounded-xl border-2 border-slate-200 focus:border-amber-600 text-slate-900 font-semibold text-sm bg-white">${this.escapeHtml(ans.features)}</textarea>
          </div>
          <div>
            <label class="block text-xs font-black uppercase tracking-wider text-slate-700 mb-1.5">${q.sloganLabel}</label>
            <input type="text" value="${this.escapeHtml(ans.slogan)}" placeholder="${this.escapeHtml(q.sloganPlaceholder)}" oninput="app.recordAdInput('slogan', this.value)" class="w-full px-4 py-3 rounded-xl border-2 border-slate-200 focus:border-amber-600 text-slate-900 font-bold text-sm bg-white">
          </div>
        </div>
      `;
    }
    // 10. MULTIPLE CHOICE
    else {
      bodyHtml = `
        <div class="space-y-3 mb-8">
          ${q.options.map((opt, i) => `
            <div onclick="app.recordExamAnswer(${i})" class="quiz-option-btn cursor-pointer ${currentAns === i ? 'selected' : ''}">
              <span class="w-7 h-7 rounded-lg ${currentAns === i ? 'bg-amber-600 text-white' : 'bg-slate-100 text-slate-700'} font-black text-xs flex items-center justify-center shrink-0">
                ${String.fromCharCode(65 + i)}
              </span>
              <span class="flex-1">${opt}</span>
            </div>
          `).join("")}
        </div>
      `;
    }

    const typeLabels = {
      fill_blanks: "✍️ Rellenar huecos",
      classify_inputs: "🏷️ Clasificación de términos",
      text_input: "📝 Respuesta escrita",
      tap_words: "🔍 Selección de palabras",
      accent_grid: "⚖️ Poner tildes en palabras",
      accent_text: "📝 Corrección de texto con tildes",
      prefix_produce: "✏️ Inventar palabras con prefijo",
      unique_list_input: "📚 Lista de conceptos",
      ad_complete: "📢 Redacción de anuncio",
      multiple_choice: "🎯 Razonamiento test"
    };
    const typeBadge = typeLabels[q.type] || "🎯 Razonamiento";

    const narrativeHtml = exam.context ? `
      <div class="mb-6 rounded-2xl bg-amber-50/70 border-2 border-amber-200 overflow-hidden">
        <div class="px-4 py-2.5 flex items-center justify-between gap-2 bg-amber-100/70 border-b border-amber-200">
          <span class="text-xs font-black uppercase text-amber-900 tracking-wider flex items-center gap-1.5">
            <span>📜</span> <span>Lectura del caso práctico</span>
          </span>
          <div class="flex items-center gap-2">
            <button type="button" onclick="app.speakExamContext()" class="text-[11px] font-black text-amber-800 hover:text-amber-900 bg-white px-2.5 py-1 rounded-lg border border-amber-300">
              🗣️ Escuchar
            </button>
            <button type="button" id="btn-toggle-context" onclick="app.toggleExamContext()" class="text-[11px] font-black text-amber-900 bg-white px-2.5 py-1 rounded-lg border border-amber-300">
              ${(qIndex === 0 || this.examState.contextOpen) ? 'Ocultar lectura ▲' : 'Mostrar lectura ▼'}
            </button>
          </div>
        </div>
        <div id="exam-context-body" class="${(qIndex === 0 || this.examState.contextOpen) ? '' : 'hidden'} p-4 sm:p-5">
          <p class="text-xs sm:text-sm text-slate-700 leading-relaxed italic whitespace-pre-line">${exam.context}</p>
        </div>
      </div>
    ` : "";

    container.innerHTML = `
      <div class="p-6 sm:p-8 animate-pop">
        <div class="flex items-center justify-between border-b border-slate-200 pb-3 mb-5 gap-2">
          <div>
            <span class="text-xs font-black uppercase tracking-wider text-amber-800 bg-amber-50 px-2.5 py-1 rounded-md">
              ${exam.title}
            </span>
            <p class="text-xs text-slate-500 mt-1 font-semibold">${typeBadge} · Simulador de Examen</p>
          </div>
          <span class="text-sm font-black text-slate-700 bg-slate-100 px-3 py-1 rounded-full shrink-0">
            Pregunta ${qIndex + 1} / ${totalQ}
          </span>
        </div>

        ${narrativeHtml}

        <h3 class="text-lg sm:text-xl font-black text-slate-900 leading-snug mb-3">
          ${q.question}
        </h3>
        <button type="button" onclick="app.speakCurrentMissionQuestion()" class="text-xs text-amber-700 hover:text-amber-900 font-bold mb-6 flex items-center gap-1">
          🗣️ Escuchar en voz alta
        </button>

        ${bodyHtml}

        <div class="flex items-center justify-between pt-4 border-t border-slate-200">
          <button onclick="app.prevExamQuestion()" ${qIndex === 0 ? 'disabled class="opacity-40 cursor-not-allowed text-slate-400 font-bold text-sm px-4 py-2"' : 'class="px-4 py-2 rounded-xl text-sm font-bold text-slate-600 hover:bg-slate-100 transition-colors"'}>
            ⬅️ Anterior
          </button>

          ${qIndex === totalQ - 1 ? `
            <button id="btn-exam-next" onclick="app.finishExam()" class="btn-bounce px-6 py-2.5 rounded-xl font-black text-sm text-white bg-amber-600 hover:bg-amber-700 shadow-md">
              Corregir Examen Completo 📝
            </button>
          ` : `
            <button id="btn-exam-next" onclick="app.nextExamQuestion()" class="btn-bounce px-6 py-2.5 rounded-xl font-black text-sm text-white bg-amber-600 hover:bg-amber-700 shadow-md">
              Siguiente ➡️
            </button>
          `}
        </div>
      </div>
    `;

    if (this.voiceEnabled && window.soundManager) {
      window.soundManager.speak(q.question);
    }
  }

  recordExamAnswer(optionIndex) {
    this.examState.answers[this.examState.currentQuestionIndex] = optionIndex;
    if (window.soundManager) window.soundManager.playClick();
    this.renderExamQuestion();
  }

  recordBlankInput(blankIdx, value) {
    const qIndex = this.examState.currentQuestionIndex;
    const q = this.data.exams[this.examState.activeExamId].questions[qIndex];
    if (!Array.isArray(this.examState.answers[qIndex])) {
      this.examState.answers[qIndex] = new Array(q.blanks.length).fill("");
    }
    this.examState.answers[qIndex][blankIdx] = value;
    const el = document.getElementById(`blank-${blankIdx}`);
    if (el) el.classList.toggle("filled", !!value.trim());
  }

  setActiveBlank(blankIdx) {
    this.activeBlankIndex = blankIdx;
  }

  insertWordToBlank(word) {
    const qIndex = this.examState.currentQuestionIndex;
    const q = this.data.exams[this.examState.activeExamId].questions[qIndex];
    if (!q || q.type !== "fill_blanks") return;

    if (!Array.isArray(this.examState.answers[qIndex])) {
      this.examState.answers[qIndex] = new Array(q.blanks.length).fill("");
    }

    let targetIdx = this.activeBlankIndex;
    if (targetIdx < 0 || targetIdx >= q.blanks.length) targetIdx = 0;

    this.recordBlankInput(targetIdx, word);
    const inputEl = document.getElementById(`blank-${targetIdx}`);
    if (inputEl) {
      inputEl.value = word;
      inputEl.classList.add("filled");
    }

    if (targetIdx + 1 < q.blanks.length) {
      this.activeBlankIndex = targetIdx + 1;
      const nextInput = document.getElementById(`blank-${targetIdx + 1}`);
      if (nextInput) nextInput.focus();
    }
    if (window.soundManager) window.soundManager.playClick();
  }

  recordTextInput(inputIdx, value) {
    const qIndex = this.examState.currentQuestionIndex;
    const q = this.data.exams[this.examState.activeExamId].questions[qIndex];
    const totalInputs = q.inputs ? q.inputs.length : 1;
    if (!Array.isArray(this.examState.answers[qIndex])) {
      this.examState.answers[qIndex] = new Array(totalInputs).fill("");
    }
    this.examState.answers[qIndex][inputIdx] = value;
  }

  setActiveTextInput(inputIdx) {
    this.activeTextInputIndex = inputIdx;
  }

  quickFillTextInput(inputIdx, opt) {
    this.recordTextInput(inputIdx, opt);
    const el = document.getElementById(`text-input-${inputIdx}`);
    if (el) el.value = opt;
    const wrap = document.getElementById(`text-quick-${inputIdx}`);
    if (wrap) {
      wrap.querySelectorAll("button").forEach(b => {
        b.classList.toggle("selected", this.normalizeAnswerText(b.textContent) === this.normalizeAnswerText(opt));
      });
    }
    if (window.soundManager) window.soundManager.playClick();
  }

  insertWordToTextInput(word) {
    const qIndex = this.examState.currentQuestionIndex;
    const q = this.data.exams[this.examState.activeExamId].questions[qIndex];
    if (!q || q.type !== "text_input") return;

    const totalInputs = q.inputs ? q.inputs.length : 1;
    if (!Array.isArray(this.examState.answers[qIndex])) {
      this.examState.answers[qIndex] = new Array(totalInputs).fill("");
    }

    let targetIdx = this.activeTextInputIndex;
    if (targetIdx < 0 || targetIdx >= totalInputs) targetIdx = 0;

    this.recordTextInput(targetIdx, word);
    const inputEl = document.getElementById(`text-input-${targetIdx}`);
    if (inputEl) inputEl.value = word;

    if (targetIdx + 1 < totalInputs) {
      this.activeTextInputIndex = targetIdx + 1;
      const nextInput = document.getElementById(`text-input-${targetIdx + 1}`);
      if (nextInput) nextInput.focus();
    }
    if (window.soundManager) window.soundManager.playClick();
  }

  recordClassifyInput(itemIdx, value) {
    const qIndex = this.examState.currentQuestionIndex;
    const q = this.data.exams[this.examState.activeExamId].questions[qIndex];
    if (!Array.isArray(this.examState.answers[qIndex])) {
      this.examState.answers[qIndex] = new Array(q.items.length).fill("");
    }
    this.examState.answers[qIndex][itemIdx] = value;
  }

  quickClassify(itemIdx, opt) {
    this.recordClassifyInput(itemIdx, opt);
    const inp = document.getElementById(`classify-input-${itemIdx}`);
    if (inp) {
      inp.value = opt;
      inp.classList.add("filled");
    }
    const wrap = document.getElementById(`classify-quick-${itemIdx}`);
    if (wrap) {
      wrap.querySelectorAll("button").forEach(b => {
        b.classList.toggle("selected", this.normalizeAnswerText(b.textContent) === this.normalizeAnswerText(opt));
      });
    }
    if (window.soundManager) window.soundManager.playClick();
  }

  toggleExamWord(idx) {
    const qIndex = this.examState.currentQuestionIndex;
    const q = this.data.exams[this.examState.activeExamId].questions[qIndex];
    const sel = this.examState.answers[qIndex];
    if (!Array.isArray(sel)) return;
    sel[idx] = !sel[idx];
    if (window.soundManager) window.soundManager.playClick();

    if (q.type === "tap_words") {
      const btn = document.getElementById(`exam-tap-${idx}`);
      if (btn) btn.classList.toggle("selected", sel[idx]);
    } else if (q.type === "accent_grid") {
      const btn = document.getElementById(`exam-grid-${idx}`);
      if (btn) {
        btn.classList.toggle("selected", sel[idx]);
        btn.innerHTML = `<span>${sel[idx] ? q.words[idx].accented : q.words[idx].base}</span>`;
      }
    }
  }

  toggleExamAccentToken(tokIdx) {
    const qIndex = this.examState.currentQuestionIndex;
    const q = this.data.exams[this.examState.activeExamId].questions[qIndex];
    const parsed = this.parseAccentTemplate(q.template);
    const sel = this.examState.answers[qIndex];
    if (!Array.isArray(sel)) return;
    sel[tokIdx] = !sel[tokIdx];
    if (window.soundManager) window.soundManager.playClick();

    const btn = document.getElementById(`exam-tok-${tokIdx}`);
    if (btn) {
      btn.classList.toggle("selected", sel[tokIdx]);
      btn.textContent = sel[tokIdx] ? parsed.tokens[tokIdx].accented : parsed.tokens[tokIdx].base;
    }
  }

  recordPrefixProduce(gIdx, wIdx, value) {
    const qIndex = this.examState.currentQuestionIndex;
    const ans = this.examState.answers[qIndex];
    if (Array.isArray(ans) && Array.isArray(ans[gIdx])) {
      ans[gIdx][wIdx] = value;
    }
  }

  recordUniqueListInput(idx, value) {
    const qIndex = this.examState.currentQuestionIndex;
    const ans = this.examState.answers[qIndex];
    if (Array.isArray(ans)) {
      ans[idx] = value;
    }
  }

  recordAdInput(field, value) {
    const qIndex = this.examState.currentQuestionIndex;
    if (!this.examState.answers[qIndex] || typeof this.examState.answers[qIndex] !== "object") {
      this.examState.answers[qIndex] = { features: "", slogan: "" };
    }
    this.examState.answers[qIndex][field] = value;
  }

  nextExamQuestion() {
    const exam = this.data.exams[this.examState.activeExamId];
    if (this.examState.currentQuestionIndex < exam.questions.length - 1) {
      this.examState.currentQuestionIndex++;
      this.activeBlankIndex = 0;
      this.activeTextInputIndex = 0;
      this.renderExamQuestion();
    }
  }

  prevExamQuestion() {
    if (this.examState.currentQuestionIndex > 0) {
      this.examState.currentQuestionIndex--;
      this.activeBlankIndex = 0;
      this.activeTextInputIndex = 0;
      this.renderExamQuestion();
    }
  }

  // Validación inteligente de palabra producida con prefijo (acepta diccionario + regla morfológica, rechaza trampas)
  validatePrefixWord(rawWord, group) {
    const norm = this.normalizeAnswerText(rawWord).replace(/\s+/g, "");
    if (!norm || norm.length <= group.prefix.length + 2) {
      return { ok: false, norm, reason: "Demasiado corta o vacía" };
    }
    if (!norm.startsWith(group.prefix)) {
      return { ok: false, norm, reason: `No empieza por ${group.prefix}-` };
    }
    if ((group.traps || []).some(t => this.normalizeAnswerText(t) === norm)) {
      return { ok: false, norm, reason: "Palabra trampa (sin prefijo real)" };
    }
    const cleanKnown = (group.knownWords || [])
      .filter(k => !k.endsWith("?NO"))
      .map(k => this.normalizeAnswerText(k));
    if (cleanKnown.includes(norm)) {
      return { ok: true, norm };
    }
    const rest = norm.slice(group.prefix.length);
    if ((group.validRoots || []).some(r => this.normalizeAnswerText(r) === rest)) {
      return { ok: true, norm };
    }
    // Regla morfológica abierta: raíz restante >= 3 letras y solo letras españolas
    if (/^[a-z]{3,}$/.test(rest) && !["ear", "ido", "ito", "cio", "ado"].includes(rest)) {
      return { ok: true, norm };
    }
    return { ok: false, norm, reason: "No parece una palabra derivada válida" };
  }

  checkQuestionCorrectness(q, userAns) {
    if (userAns === undefined || userAns === null) {
      return { isOk: false, scoreRatio: 0, details: [] };
    }

    if (q.type === "fill_blanks") {
      if (!Array.isArray(userAns)) return { isOk: false, scoreRatio: 0, details: [] };
      let correctBlanks = 0;
      const details = q.blanks.map((b, bIdx) => {
        const val = this.normalizeAnswerText(userAns[bIdx] || "");
        const match = b.accepted.some(acc => this.normalizeAnswerText(acc) === val);
        if (match) correctBlanks++;
        return { user: userAns[bIdx] || "", expected: b.accepted[0], isOk: match };
      });
      const ratio = q.blanks.length > 0 ? (correctBlanks / q.blanks.length) : 0;
      return { isOk: ratio === 1, scoreRatio: ratio, details };
    }

    if (q.type === "classify_inputs") {
      if (!Array.isArray(userAns)) return { isOk: false, scoreRatio: 0, details: [] };
      let correctItems = 0;
      const details = q.items.map((item, itIdx) => {
        const val = this.normalizeAnswerText(userAns[itIdx] || "");
        const match = item.accepted.some(acc => this.normalizeAnswerText(acc) === val);
        if (match) correctItems++;
        return { name: item.name, user: userAns[itIdx] || "", expected: item.accepted[0], isOk: match };
      });
      const ratio = q.items.length > 0 ? (correctItems / q.items.length) : 0;
      return { isOk: ratio === 1, scoreRatio: ratio, details };
    }

    if (q.type === "text_input") {
      const inputs = q.inputs || [{ label: "Respuesta", accepted: q.accepted }];
      const arr = Array.isArray(userAns) ? userAns : [userAns];
      let correctInputs = 0;
      const details = inputs.map((inp, iIdx) => {
        const val = this.normalizeAnswerText(arr[iIdx] || "");
        const match = inp.accepted.some(acc => this.normalizeAnswerText(acc) === val);
        if (match) correctInputs++;
        return { label: inp.label, user: arr[iIdx] || "", expected: inp.accepted[0], isOk: match };
      });
      const ratio = inputs.length > 0 ? (correctInputs / inputs.length) : 0;
      return { isOk: ratio === 1, scoreRatio: ratio, details };
    }

    if (q.type === "tap_words") {
      if (!Array.isArray(userAns)) return { isOk: false, scoreRatio: 0, details: [] };
      const targets = q.words.filter(w => w.isTarget).length;
      let hits = 0;
      let falsePos = 0;
      const details = q.words.map((w, idx) => {
        const sel = !!userAns[idx];
        if (w.isTarget && sel) hits++;
        if (!w.isTarget && sel) falsePos++;
        return { word: w.word, selected: sel, shouldSelect: w.isTarget, isOk: sel === w.isTarget };
      });
      const ratio = targets > 0 ? Math.max(0, hits - falsePos) / targets : 0;
      return { isOk: hits === targets && falsePos === 0, scoreRatio: ratio, details };
    }

    if (q.type === "accent_grid") {
      if (!Array.isArray(userAns)) return { isOk: false, scoreRatio: 0, details: [] };
      const targets = q.words.filter(w => w.needsTilde).length;
      let hits = 0;
      let falsePos = 0;
      const details = q.words.map((w, idx) => {
        const sel = !!userAns[idx];
        if (w.needsTilde && sel) hits++;
        if (!w.needsTilde && sel) falsePos++;
        return { word: w.accented, selected: sel, shouldSelect: w.needsTilde, isOk: sel === w.needsTilde };
      });
      const ratio = targets > 0 ? Math.max(0, hits - falsePos) / targets : 0;
      return { isOk: hits === targets && falsePos === 0, scoreRatio: ratio, details };
    }

    if (q.type === "accent_text") {
      if (!Array.isArray(userAns)) return { isOk: false, scoreRatio: 0, details: [] };
      const parsed = this.parseAccentTemplate(q.template);
      const targets = parsed.tokens.filter(t => t.needsTilde).length;
      let hits = 0;
      let falsePos = 0;
      const details = parsed.tokens.map((t, idx) => {
        const sel = !!userAns[idx];
        if (t.needsTilde && sel) hits++;
        if (!t.needsTilde && sel) falsePos++;
        return { word: t.accented, selected: sel, shouldSelect: t.needsTilde, isOk: sel === t.needsTilde };
      });
      const ratio = targets > 0 ? Math.max(0, hits - falsePos) / targets : 0;
      return { isOk: hits === targets && falsePos === 0, scoreRatio: ratio, details };
    }

    if (q.type === "prefix_produce") {
      if (!Array.isArray(userAns)) return { isOk: false, scoreRatio: 0, details: [] };
      let hits = 0;
      let total = 0;
      const details = [];
      q.groups.forEach((grp, gIdx) => {
        const seen = new Set();
        const pair = Array.isArray(userAns[gIdx]) ? userAns[gIdx] : ["", ""];
        [0, 1].forEach(wIdx => {
          total++;
          const raw = pair[wIdx] || "";
          const check = this.validatePrefixWord(raw, grp);
          let ok = check.ok;
          let reason = check.reason || "";
          if (ok && seen.has(check.norm)) {
            ok = false;
            reason = "Palabra repetida";
          }
          if (ok) {
            seen.add(check.norm);
            hits++;
          }
          details.push({ label: `${grp.label} (${wIdx + 1})`, user: raw, ok, reason });
        });
      });
      const ratio = total > 0 ? hits / total : 0;
      return { isOk: ratio === 1, scoreRatio: ratio, details };
    }

    if (q.type === "unique_list_input") {
      if (!Array.isArray(userAns)) return { isOk: false, scoreRatio: 0, details: [] };
      const poolNorm = q.acceptedPool.map(p => this.normalizeAnswerText(p));
      const usedCanonical = new Set();
      let hits = 0;
      const canonicalOf = (n) => {
        if (n.includes("cuento")) return "cuento";
        if (n.includes("novela")) return "novela";
        if (n.includes("leyenda")) return "leyenda";
        if (n.includes("fabula")) return "fabula";
        return n;
      };
      const details = userAns.map((raw, idx) => {
        const n = this.normalizeAnswerText(raw || "");
        const can = canonicalOf(n);
        const valid = poolNorm.includes(n) && !usedCanonical.has(can);
        if (valid) {
          usedCanonical.add(can);
          hits++;
        }
        return { label: `Obra ${idx + 1}`, user: raw || "", isOk: valid };
      });
      const count = q.count || userAns.length;
      const ratio = count > 0 ? hits / count : 0;
      return { isOk: ratio === 1, scoreRatio: ratio, details };
    }

    if (q.type === "ad_complete") {
      const f = (userAns.features || "").trim();
      const s = (userAns.slogan || "").trim();
      const fWords = f.split(/\s+/).filter(Boolean).length;
      const sWords = s.split(/\s+/).filter(Boolean).length;
      const fOk = f.length >= 15 && fWords >= 3;
      const sOk = s.length >= 10 && sWords >= 2;
      const ratio = (fOk ? 0.5 : 0) + (sOk ? 0.5 : 0);
      return {
        isOk: fOk && sOk,
        scoreRatio: ratio,
        details: [
          { label: "Características", user: f, isOk: fOk },
          { label: "Eslogan", user: s, isOk: sOk }
        ]
      };
    }

    // multiple_choice / choice
    const isOk = (userAns === q.correct);
    return { isOk, scoreRatio: isOk ? 1 : 0, details: [] };
  }

  finishExam() {
    const exam = this.data.exams[this.examState.activeExamId];
    let totalScore = 0;
    let perfectCount = 0;

    exam.questions.forEach((q, idx) => {
      const res = this.checkQuestionCorrectness(q, this.examState.answers[idx]);
      totalScore += res.scoreRatio;
      if (res.isOk) perfectCount++;
    });

    const finalGrade = Math.round((totalScore / exam.questions.length) * 10 * 10) / 10;
    this.examState.lastScore = finalGrade;
    this.examState.finished = true;
    this.saveState();
    this.renderCheatsheet();

    if (finalGrade >= 5) {
      const awardedStars = Math.round(finalGrade * 2);
      this.addStars(awardedStars);
      if (window.soundManager) window.soundManager.playSuccess();
      if (finalGrade >= 8) {
        this.launchConfetti({ particleCount: 120, spread: 80, origin: { y: 0.5 } });
      }
    } else {
      if (window.soundManager) window.soundManager.playError();
    }

    const activeView = document.getElementById("exam-active");
    const resultsView = document.getElementById("exam-results");
    if (activeView) activeView.classList.add("hidden");
    if (resultsView) resultsView.classList.remove("hidden");

    this.renderExamResults(finalGrade, perfectCount, totalScore);
  }

  renderExamResults(grade, perfectCount, totalScore) {
    const resultsView = document.getElementById("exam-results");
    const exam = this.data.exams[this.examState.activeExamId];
    if (!resultsView || !exam) return;

    const isHonor = grade >= 9;
    const isPassed = grade >= 5;

    resultsView.innerHTML = `
      <div class="space-y-8 animate-pop">
        <div class="card-playful p-8 text-center max-w-xl mx-auto border-2 ${isHonor ? 'border-amber-400 bg-amber-50/50' : isPassed ? 'border-emerald-300' : 'border-rose-300'}">
          <div class="w-24 h-24 mx-auto rounded-full ${isHonor ? 'bg-amber-100 text-amber-600' : isPassed ? 'bg-emerald-100 text-emerald-600' : 'bg-rose-100 text-rose-600'} flex items-center justify-center text-5xl mb-4 shadow-inner">
            ${isHonor ? '⭐' : isPassed ? '🎉' : '📖'}
          </div>
          <span class="text-xs font-black uppercase tracking-wider text-amber-800 bg-amber-100 px-3 py-1 rounded-full">
            ${exam.title}
          </span>
          <h2 class="text-4xl font-black text-slate-900 mt-3 mb-1">
            ${grade} <span class="text-xl font-bold text-slate-400">/ 10</span>
          </h2>
          <p class="text-sm font-bold text-slate-600 mb-6">
            ${isHonor ? '¡Sobresaliente! Dominio absoluto de los contenidos para el examen.' : isPassed ? '¡Aprobado con éxito! Buen repaso, continúa afianzando los conceptos.' : 'Ánimo ' + this.escapeHtml(this.studentName) + ', revisa las explicaciones de abajo y repite la prueba.'}
          </p>

          <div class="flex flex-wrap items-center justify-center gap-3">
            <button onclick="app.startExam('${this.examState.activeExamId}')" class="px-5 py-2.5 rounded-xl font-bold text-sm text-slate-700 bg-slate-100 hover:bg-slate-200 transition-colors">
              Repetir Examen 🔄
            </button>
            <button onclick="app.showExamSelector()" class="px-5 py-2.5 rounded-xl font-bold text-sm text-amber-700 bg-amber-50 hover:bg-amber-100 transition-colors">
              Elegir otra Prueba 📋
            </button>
            <button onclick="app.navigate('chuleta')" class="btn-bounce px-6 py-2.5 rounded-xl font-black text-sm text-white bg-amber-600 hover:bg-amber-700 shadow-md">
              Ver Diploma de Honor 🎓
            </button>
          </div>
        </div>

        <div class="max-w-3xl mx-auto space-y-4">
          <h3 class="text-lg font-black text-slate-900 flex items-center gap-2">
            <span>🔍</span> <span>Corrección Detallada con Explicaciones Pedagógicas</span>
          </h3>

          ${exam.questions.map((q, idx) => {
            const userAns = this.examState.answers[idx];
            const check = this.checkQuestionCorrectness(q, userAns);

            let ansDisplay = "";
            if (q.type === "multiple_choice" || q.type === "choice") {
              const optChosen = (userAns !== null && userAns !== undefined) ? q.options[userAns] : "Sin responder";
              const optCorrect = q.options[q.correct];
              ansDisplay = `
                <p class="text-xs text-slate-600"><strong>Tu respuesta:</strong> <span class="${check.isOk ? 'text-emerald-700 font-bold' : 'text-rose-700 font-bold'}">${optChosen}</span></p>
                ${!check.isOk ? `<p class="text-xs text-slate-600 mt-1"><strong>Respuesta esperada:</strong> <span class="text-emerald-700 font-bold">${optCorrect}</span></p>` : ""}
              `;
            } else if (q.type === "fill_blanks") {
              ansDisplay = `<div class="space-y-1 text-xs">${check.details.map((d, bIdx) => `<p class="${d.isOk ? 'text-emerald-700' : 'text-rose-700'}">Hueco ${bIdx + 1}: <strong>"${this.escapeHtml(d.user || '(vacío)')}"</strong> ${d.isOk ? '✓' : `(esperado: "${d.expected}")`}</p>`).join("")}</div>`;
            } else if (q.type === "classify_inputs") {
              ansDisplay = `<div class="space-y-1 text-xs">${check.details.map(d => `<p class="${d.isOk ? 'text-emerald-700' : 'text-rose-700'}">${d.name}: <strong>"${this.escapeHtml(d.user || '(vacío)')}"</strong> ${d.isOk ? '✓' : `(esperado: "${d.expected}")`}</p>`).join("")}</div>`;
            } else if (q.type === "text_input") {
              ansDisplay = `<div class="space-y-1 text-xs">${check.details.map(d => `<p class="${d.isOk ? 'text-emerald-700' : 'text-rose-700'}">${d.label}: <strong>"${this.escapeHtml(d.user || '(vacío)')}"</strong> ${d.isOk ? '✓' : `(esperado: "${d.expected}")`}</p>`).join("")}</div>`;
            } else if (q.type === "tap_words" || q.type === "accent_grid" || q.type === "accent_text") {
              ansDisplay = `<div class="flex flex-wrap gap-1.5">${check.details.map(d => `<span class="text-xs px-2 py-0.5 rounded-md font-bold ${d.isOk ? 'bg-emerald-100 text-emerald-800' : 'bg-rose-100 text-rose-800'}">${d.word}: ${d.shouldSelect ? (d.selected ? '✓ marcada' : '✗ faltó marcar') : (d.selected ? '✗ no debía marcarse' : '✓ sin marcar')}</span>`).join("")}</div>`;
            } else if (q.type === "prefix_produce") {
              ansDisplay = `<div class="space-y-1 text-xs">${check.details.map(d => `<p class="${d.ok ? 'text-emerald-700' : 'text-rose-700'}">${d.label}: <strong>"${this.escapeHtml(d.user || '(vacío)')}"</strong> ${d.ok ? '✓ válida' : `✗ (${d.reason})`}</p>`).join("")}</div>`;
            } else if (q.type === "unique_list_input") {
              ansDisplay = `<div class="space-y-1 text-xs">${check.details.map(d => `<p class="${d.isOk ? 'text-emerald-700' : 'text-rose-700'}">${d.label}: <strong>"${this.escapeHtml(d.user || '(vacío)')}"</strong> ${d.isOk ? '✓' : '✗ (esperado: cuento, novela, fábula o leyenda sin repetir)'}</p>`).join("")}</div>`;
            } else if (q.type === "ad_complete") {
              ansDisplay = `
                <div class="space-y-1 text-xs">
                  ${check.details.map(d => `<p class="${d.isOk ? 'text-emerald-700' : 'text-rose-700'}">${d.label}: <strong>"${this.escapeHtml(d.user || '(vacío)')}"</strong> ${d.isOk ? '✓ Completo' : '✗ Muy breve, explica más detalles'}</p>`).join("")}
                  <p class="text-slate-600 mt-1"><strong>Ejemplo modelo:</strong> ${q.modelAnswer}</p>
                </div>
              `;
            }

            return `
              <div class="p-5 rounded-2xl border-2 ${check.isOk ? 'bg-white border-emerald-200' : check.scoreRatio > 0 ? 'bg-amber-50/40 border-amber-300' : 'bg-white border-rose-200'}">
                <div class="flex items-center justify-between gap-2 mb-2">
                  <span class="text-xs font-black uppercase text-slate-500">Pregunta ${idx + 1}</span>
                  <span class="text-xs font-black px-2 py-0.5 rounded-full ${check.isOk ? 'bg-emerald-100 text-emerald-800' : check.scoreRatio > 0 ? 'bg-amber-100 text-amber-800' : 'bg-rose-100 text-rose-800'}">
                    ${check.isOk ? '✓ Correcto (1 pto)' : check.scoreRatio > 0 ? `Parcial (${Math.round(check.scoreRatio * 10) / 10} ptos)` : '✗ A repasar (0 ptos)'}
                  </span>
                </div>
                <h4 class="text-sm sm:text-base font-black text-slate-900 mb-3">${q.question}</h4>
                ${ansDisplay}
                <div class="mt-3 pt-3 border-t border-slate-100 bg-slate-50/80 p-3 rounded-xl">
                  <p class="text-xs text-slate-600 font-semibold leading-relaxed">
                    <span class="font-black text-amber-800">💡 Explicación didáctica:</span> ${q.explanation}
                  </p>
                </div>
              </div>
            `;
          }).join("")}
        </div>
      </div>
    `;
  }

  showExamSelector() {
    const selectorView = document.getElementById("exam-selector");
    const activeView = document.getElementById("exam-active");
    const resultsView = document.getElementById("exam-results");

    if (selectorView) selectorView.classList.remove("hidden");
    if (activeView) activeView.classList.add("hidden");
    if (resultsView) resultsView.classList.add("hidden");
  }

  // ===========================================================================
  // VISTA 4: DESAFÍO EXPRESS (BARAJADO FISHER-YATES SIN REPETIR LA ANTERIOR)
  // ===========================================================================
  startExpressQuestion() {
    const pool = this.data.expressPool;
    let randomIdx = Math.floor(Math.random() * pool.length);
    if (pool.length > 1 && randomIdx === this.expressState.lastIndex) {
      randomIdx = (randomIdx + 1) % pool.length;
    }
    this.expressState.lastIndex = randomIdx;

    const rawQ = pool[randomIdx];
    const indexed = rawQ.options.map((opt, idx) => ({ opt, isCorrect: idx === rawQ.correct }));
    for (let i = indexed.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [indexed[i], indexed[j]] = [indexed[j], indexed[i]];
    }

    this.expressState.currentQuestion = {
      q: rawQ.q,
      options: indexed.map(x => x.opt),
      correct: indexed.findIndex(x => x.isCorrect),
      exp: rawQ.exp
    };
    this.expressState.answered = false;

    const streakEl = document.getElementById("express-streak");
    if (streakEl) streakEl.textContent = this.expressState.streak;

    const card = document.getElementById("express-card");
    if (!card) return;
    const q = this.expressState.currentQuestion;

    card.innerHTML = `
      <div class="p-6 sm:p-8 animate-pop">
        <div class="flex items-center justify-between border-b border-slate-200 pb-3 mb-6">
          <span class="text-xs font-black uppercase tracking-wider text-amber-800 bg-amber-50 px-2.5 py-1 rounded-md">
            ⚡ Pregunta Rápida
          </span>
          <span class="text-xs font-black text-amber-700 bg-amber-100 px-3 py-1 rounded-full flex items-center gap-1">
            🔥 Racha: <strong>${this.expressState.streak}</strong>
          </span>
        </div>

        <h3 class="text-lg sm:text-xl font-black text-slate-900 leading-snug mb-3">
          ${q.q}
        </h3>
        <button type="button" onclick="app.speakCurrentExpressQuestion()" class="text-xs text-amber-700 hover:text-amber-900 font-bold mb-6 flex items-center gap-1">
          🗣️ Escuchar en voz alta
        </button>

        <div class="space-y-3 mb-6">
          ${q.options.map((opt, i) => `
            <button onclick="app.answerExpress(${i})" id="exp-opt-${i}" class="w-full quiz-option-btn">
              <span class="w-7 h-7 rounded-lg bg-slate-100 font-black text-xs flex items-center justify-center text-slate-700 shrink-0">
                ${String.fromCharCode(65 + i)}
              </span>
              <span class="flex-1">${opt}</span>
            </button>
          `).join("")}
        </div>

        <div id="express-feedback" class="hidden p-4 rounded-2xl mb-6"></div>

        <div class="flex justify-end pt-4 border-t border-slate-200">
          <button onclick="app.startExpressQuestion()" id="btn-next-express" class="hidden btn-bounce px-6 py-2.5 rounded-xl font-black text-sm text-white bg-amber-600 hover:bg-amber-700 shadow-md">
            Otra Pregunta ⚡
          </button>
        </div>
      </div>
    `;

    if (this.voiceEnabled && window.soundManager) {
      window.soundManager.speak(q.q);
    }
  }

  answerExpress(chosenIdx) {
    if (this.expressState.answered) return;
    this.expressState.answered = true;

    const q = this.expressState.currentQuestion;
    const isCorrect = (chosenIdx === q.correct);

    q.options.forEach((_, i) => {
      const btn = document.getElementById(`exp-opt-${i}`);
      if (btn) {
        btn.disabled = true;
        if (i === q.correct) btn.classList.add("correct");
        else if (i === chosenIdx) btn.classList.add("incorrect");
      }
    });

    const fb = document.getElementById("express-feedback");
    if (isCorrect) {
      this.expressState.streak++;
      this.addStars(1);
      if (window.soundManager) window.soundManager.playCorrect();
      fb.className = "p-4 rounded-2xl mb-6 bg-emerald-50 border-2 border-emerald-200 text-emerald-900";
      fb.innerHTML = `
        <div class="flex items-start gap-3">
          <span class="text-2xl">🔥</span>
          <div>
            <p class="font-black text-sm text-emerald-800">¡Acertaste! Racha aumentada a ${this.expressState.streak} (+1 estrella ⭐)</p>
            <p class="text-xs mt-1 font-semibold">${q.exp}</p>
          </div>
        </div>
      `;
    } else {
      this.expressState.streak = 0;
      if (window.soundManager) window.soundManager.playError();
      fb.className = "p-4 rounded-2xl mb-6 bg-rose-50 border-2 border-rose-200 text-rose-900";
      fb.innerHTML = `
        <div class="flex items-start gap-3">
          <span class="text-2xl">💡</span>
          <div>
            <p class="font-black text-sm text-rose-800">¡Oh, no! La racha se reinicia, pero aprendemos:</p>
            <p class="text-xs mt-1 font-semibold">${q.exp}</p>
          </div>
        </div>
      `;
    }
    fb.classList.remove("hidden");

    const streakEl = document.getElementById("express-streak");
    if (streakEl) streakEl.textContent = this.expressState.streak;

    const nextBtn = document.getElementById("btn-next-express");
    if (nextBtn) nextBtn.classList.remove("hidden");
  }

  // ===========================================================================
  // VISTA 5: ARCADE CONTRARRELOJ (2 O 3 BOTONES + FLASH FEEDBACK + TICK)
  // ===========================================================================
  selectArcadeMode(modeId) {
    this.arcadeState.currentModeId = modeId;
    this.stopArcade();
    const mode = this.data.arcade.modes.find(m => m.id === modeId);
    if (!mode) return;

    document.querySelectorAll(".arcade-mode-btn").forEach(b => {
      b.classList.remove("bg-amber-600", "text-white");
      b.classList.add("bg-white", "text-slate-700");
    });
    const activeBtn = document.getElementById(`arcade-mode-${modeId}`);
    if (activeBtn) {
      activeBtn.classList.add("bg-amber-600", "text-white");
      activeBtn.classList.remove("bg-white", "text-slate-700");
    }

    const descEl = document.getElementById("arcade-desc");
    if (descEl) descEl.textContent = mode.description;

    this.resetArcadeScreen();
  }

  resetArcadeScreen() {
    const card = document.getElementById("arcade-game-card");
    const mode = this.data.arcade.modes.find(m => m.id === this.arcadeState.currentModeId);
    if (!card || !mode) return;

    this.arcadeState.timeLeft = 45;
    this.arcadeState.score = 0;
    this.arcadeState.streak = 0;
    this.updateArcadeStatsUI();

    card.innerHTML = `
      <div class="p-8 text-center max-w-md mx-auto space-y-6">
        <div class="w-20 h-20 mx-auto rounded-3xl bg-amber-100 text-amber-700 flex items-center justify-center text-4xl shadow-inner">
          🕹️
        </div>
        <div>
          <h3 class="text-2xl font-black text-slate-900">${mode.title}</h3>
          <p class="text-xs text-slate-500 font-semibold mt-2">${mode.description}</p>
        </div>
        <p class="text-xs font-bold text-amber-800 bg-amber-50 p-3 rounded-xl border border-amber-200">
          ⏱️ Tienes <strong>45 segundos</strong> para clasificar tantas palabras como puedas. ¡Récord actual: <strong>${this.arcadeState.highScore} puntos</strong>!
        </p>
        <button onclick="app.startArcadeGame()" class="btn-bounce w-full py-4 rounded-2xl font-black text-base text-white bg-amber-600 hover:bg-amber-700 shadow-lg flex items-center justify-center gap-2">
          <span>¡Comenzar Desafío!</span> <span>🚀</span>
        </button>
      </div>
    `;
  }

  startArcadeGame() {
    this.arcadeState.isPlaying = true;
    this.arcadeState.score = 0;
    this.arcadeState.streak = 0;
    this.arcadeState.timeLeft = 45;
    this.arcadeState.lastIndex = -1;

    this.updateArcadeStatsUI();
    this.nextArcadeItem();

    if (this.arcadeState.timerId) clearInterval(this.arcadeState.timerId);
    this.arcadeState.timerId = setInterval(() => {
      this.arcadeState.timeLeft--;
      const timerEl = document.getElementById("arcade-timer");
      if (timerEl) timerEl.textContent = `${this.arcadeState.timeLeft}s`;

      if (this.arcadeState.timeLeft <= 5 && this.arcadeState.timeLeft > 0) {
        if (window.soundManager) window.soundManager.playTick();
      }
      if (this.arcadeState.timeLeft <= 0) {
        this.finishArcadeGame();
      }
    }, 1000);
  }

  stopArcade() {
    this.arcadeState.isPlaying = false;
    if (this.arcadeState.timerId) {
      clearInterval(this.arcadeState.timerId);
      this.arcadeState.timerId = null;
    }
    if (this.arcadeState.flashTimerId) {
      clearTimeout(this.arcadeState.flashTimerId);
      this.arcadeState.flashTimerId = null;
    }
  }

  updateArcadeStatsUI() {
    const scoreEl = document.getElementById("arcade-score");
    const streakEl = document.getElementById("arcade-streak");
    const timerEl = document.getElementById("arcade-timer");

    if (scoreEl) scoreEl.textContent = this.arcadeState.score;
    if (streakEl) streakEl.textContent = `x${Math.min(4, Math.floor(this.arcadeState.streak / 3) + 1)}`;
    if (timerEl) timerEl.textContent = `${this.arcadeState.timeLeft}s`;
  }

  nextArcadeItem(flashMessage, flashIsOk) {
    const mode = this.data.arcade.modes.find(m => m.id === this.arcadeState.currentModeId);
    if (!mode) return;

    const items = mode.items;
    let idx = Math.floor(Math.random() * items.length);
    if (items.length > 1 && idx === this.arcadeState.lastIndex) {
      idx = (idx + 1) % items.length;
    }
    this.arcadeState.lastIndex = idx;
    const randomItem = items[idx];
    this.arcadeState.currentQuestion = randomItem;

    const card = document.getElementById("arcade-game-card");
    if (!card) return;

    const colsClass = mode.buttons.length === 3 ? "grid-cols-1 sm:grid-cols-3" : "grid-cols-2";

    card.innerHTML = `
      <div class="p-6 sm:p-10 text-center space-y-6 animate-pop">
        <div class="min-h-[28px] flex items-center justify-center">
          ${flashMessage ? `
            <span id="arcade-flash" class="text-xs font-black px-3 py-1 rounded-full ${flashIsOk ? 'bg-emerald-100 text-emerald-800' : 'bg-rose-100 text-rose-800'}">
              ${flashMessage}
            </span>
          ` : `
            <span class="text-xs font-black uppercase tracking-wider text-slate-400 bg-slate-100 px-3 py-1 rounded-full">
              Palabra a clasificar
            </span>
          `}
        </div>

        <div class="py-6 sm:py-8 bg-amber-50/60 rounded-3xl border-2 border-amber-200 shadow-xs">
          <h3 class="text-3xl sm:text-5xl font-black text-slate-900 tracking-tight">
            ${randomItem.word}
          </h3>
        </div>

        <div class="grid ${colsClass} gap-3">
          ${mode.buttons.map((b, bIdx) => `
            <button onclick="app.handleArcadeAnswer(${bIdx})" class="btn-bounce p-4 sm:p-5 rounded-2xl border-2 ${b.colorClass} text-white font-black text-sm sm:text-base shadow-md flex flex-col items-center justify-center gap-1">
              <span>${b.label}</span>
              <span class="text-[11px] opacity-80 font-bold hidden sm:inline">(Tecla ${bIdx + 1})</span>
            </button>
          `).join("")}
        </div>
      </div>
    `;
  }

  handleArcadeAnswer(btnIndex) {
    if (!this.arcadeState.isPlaying || !this.arcadeState.currentQuestion) return;

    const mode = this.data.arcade.modes.find(m => m.id === this.arcadeState.currentModeId);
    const btn = mode.buttons[btnIndex];
    if (!btn) return;
    const item = this.arcadeState.currentQuestion;
    const isCorrect = (btn.key === item.type);

    let flashMsg = "";
    if (isCorrect) {
      this.arcadeState.streak++;
      const multiplier = Math.min(4, Math.floor(this.arcadeState.streak / 3) + 1);
      const points = 10 * multiplier;
      this.arcadeState.score += points;
      flashMsg = `✅ +${points} pts · ${item.displayCorrect}`;
      if (window.soundManager) window.soundManager.playCorrect();
    } else {
      this.arcadeState.streak = 0;
      flashMsg = `❌ Era: ${item.displayCorrect}`;
      if (window.soundManager) window.soundManager.playError();
    }

    this.updateArcadeStatsUI();
    this.nextArcadeItem(flashMsg, isCorrect);
  }

  finishArcadeGame() {
    this.stopArcade();
    const score = this.arcadeState.score;
    const isNewHigh = score > this.arcadeState.highScore;

    if (isNewHigh) {
      this.arcadeState.highScore = score;
      this.saveState();
      this.launchConfetti({ particleCount: 100, spread: 70, origin: { y: 0.6 } });
    }

    const earnedStars = Math.floor(score / 50);
    if (earnedStars > 0) this.addStars(earnedStars);
    if (window.soundManager) window.soundManager.playSuccess();

    const card = document.getElementById("arcade-game-card");
    if (!card) return;

    card.innerHTML = `
      <div class="p-8 text-center max-w-md mx-auto space-y-6 animate-pop">
        <div class="w-20 h-20 mx-auto rounded-3xl bg-amber-100 text-amber-600 flex items-center justify-center text-5xl shadow-inner">
          🏁
        </div>
        <div>
          <h3 class="text-2xl font-black text-slate-900">¡Tiempo Terminado!</h3>
          <p class="text-3xl font-black text-amber-700 mt-2">${score} puntos</p>
          ${isNewHigh ? '<p class="text-xs font-black text-emerald-700 uppercase tracking-wider mt-1">🎉 ¡Nuevo Récord Personal!</p>' : ''}
        </div>
        <p class="text-xs text-slate-600 font-semibold bg-slate-50 p-3 rounded-xl border border-slate-200">
          Has ganado <strong>+${earnedStars} estrellas</strong> para tu marcador ⭐.
        </p>
        <div class="flex gap-3">
          <button onclick="app.startArcadeGame()" class="btn-bounce flex-1 py-3 rounded-xl font-black text-sm text-white bg-amber-600 hover:bg-amber-700 shadow-md">
            Jugar Otra Vez 🔄
          </button>
          <button onclick="app.resetArcadeScreen()" class="px-4 py-3 rounded-xl font-bold text-sm text-slate-700 bg-slate-100 hover:bg-slate-200">
            Cambiar Modo 📋
          </button>
        </div>
      </div>
    `;
  }

  // ===========================================================================
  // VISTA 6: LABORATORIO INTERACTIVO (4 SIMULADORES TÁCTILES)
  // ===========================================================================
  setupLab() {
    this.renderLab();
  }

  setLabTab(tabId) {
    this.labState.activeTab = tabId;
    if (window.soundManager) window.soundManager.playClick();
    this.renderLab();
  }

  renderLab() {
    const container = document.getElementById("lab-content-container");
    if (!container) return;

    ["prefijos", "llanas", "demostrativos", "publicidad"].forEach(t => {
      const btn = document.getElementById(`lab-tab-${t}`);
      if (btn) {
        if (t === this.labState.activeTab) {
          btn.classList.add("bg-amber-600", "text-white");
          btn.classList.remove("bg-white", "text-slate-700");
        } else {
          btn.classList.remove("bg-amber-600", "text-white");
          btn.classList.add("bg-white", "text-slate-700");
        }
      }
    });

    const activeTab = this.labState.activeTab;

    // 1. LABORATORIO DE PREFIJOS + CORTADOR CAZATRAMPAS
    if (activeTab === "prefijos") {
      const tabData = this.data.lab.tabs.find(t => t.id === "prefijos");
      const trap = this.data.lab.trapWords[this.labState.selectedTrapIndex] || this.data.lab.trapWords[0];
      container.innerHTML = `
        <div class="space-y-6">
          <div class="p-6 bg-gradient-to-r from-amber-500 to-orange-600 rounded-3xl text-white shadow-md">
            <span class="text-xs font-black uppercase tracking-wider bg-black/20 px-3 py-1 rounded-full">
              Simulador Interactivo de Derivación
            </span>
            <h3 class="text-xl sm:text-2xl font-black mt-2">🧪 La Máquina Creadora de Prefijos</h3>
            <p class="text-xs sm:text-sm text-amber-100 mt-1">Combina prefijos con palabras raíz y usa el cortador cazatrampas para comprobar si una palabra tiene prefijo real.</p>
          </div>

          <!-- Máquina de Prefijos -->
          <div class="card-playful p-6">
            <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label class="block text-xs font-black uppercase text-amber-800 mb-2">1. Selecciona un Prefijo:</label>
                <div class="grid grid-cols-2 gap-2">
                  ${tabData.items.map(item => `
                    <button onclick="app.selectLabPrefix('${item.prefix}')" class="p-3 rounded-xl border-2 font-black text-sm text-left transition-all ${this.labState.selectedPrefix === item.prefix ? 'border-amber-600 bg-amber-50 text-amber-900 shadow-sm' : 'border-slate-200 bg-white text-slate-700 hover:border-amber-300'}">
                      <span>${item.prefix}</span>
                    </button>
                  `).join("")}
                </div>
              </div>

              <div>
                <label class="block text-xs font-black uppercase text-amber-800 mb-2">2. Selecciona una Palabra Raíz:</label>
                <div class="grid grid-cols-2 gap-2">
                  ${this.getRootsForPrefix(this.labState.selectedPrefix).map(r => `
                    <button onclick="app.selectLabRoot('${r.root}')" class="p-3 rounded-xl border-2 font-black text-sm text-left transition-all ${this.labState.selectedRoot === r.root ? 'border-amber-600 bg-amber-50 text-amber-900 shadow-sm' : 'border-slate-200 bg-white text-slate-700 hover:border-amber-300'}">
                      <span>${r.root}</span>
                    </button>
                  `).join("")}
                </div>
              </div>
            </div>

            <div class="mt-8 pt-6 border-t border-slate-200 text-center">
              ${this.renderPrefixResult()}
            </div>
          </div>

          <!-- Cortador Cazatrampas -->
          <div class="card-playful p-6 space-y-4 border-2 border-orange-200">
            <div>
              <h4 class="text-base font-black text-slate-900 flex items-center gap-2">
                <span>✂️</span> <span>Cortador Cazatrampas: ¿Tiene prefijo real o es una trampa?</span>
              </h4>
              <p class="text-xs text-slate-500 font-semibold mt-0.5">Pulsa cualquier palabra para cortarla por sus primeras letras y comprobar si lo que queda existe:</p>
            </div>
            <div class="flex flex-wrap gap-2">
              ${this.data.lab.trapWords.map((tw, idx) => `
                <button onclick="app.selectTrapWord(${idx})" class="classify-btn ${this.labState.selectedTrapIndex === idx ? 'selected' : ''}">
                  ${tw.word}
                </button>
              `).join("")}
            </div>
            <div class="p-4 rounded-2xl border-2 ${trap.isPrefix ? 'bg-emerald-50 border-emerald-200' : 'bg-rose-50 border-rose-200'} animate-pop">
              <div class="flex flex-wrap items-center gap-2 text-lg font-black mb-1.5">
                <span class="px-2.5 py-0.5 rounded-lg bg-white border border-slate-200 text-amber-800">${trap.part}</span>
                <span class="text-slate-400">✂️</span>
                <span class="px-2.5 py-0.5 rounded-lg bg-white border border-slate-200 ${trap.isPrefix ? 'text-emerald-800' : 'text-rose-800'}">${trap.rest}</span>
                <span class="text-xs font-black px-3 py-1 rounded-full ${trap.isPrefix ? 'bg-emerald-100 text-emerald-800' : 'bg-rose-100 text-rose-800'}">
                  ${trap.isPrefix ? '✓ SÍ tiene prefijo real' : '🛑 Trampa: NO tiene prefijo'}
                </span>
              </div>
              <p class="text-xs font-semibold text-slate-700">${trap.reason}</p>
            </div>
          </div>

          <!-- Fichas de Estudio de Prefijos -->
          <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
            ${tabData.items.map(item => `
              <div class="card-playful p-5 space-y-2">
                <div class="flex items-center justify-between gap-2">
                  <span class="text-base font-black text-amber-800 bg-amber-100 px-3 py-1 rounded-xl">${item.prefix}</span>
                  <span class="text-xs font-bold text-slate-500">${item.meaning}</span>
                </div>
                <div class="pt-2">
                  <p class="text-xs text-slate-600"><strong>Ejemplos:</strong> ${item.examples.map(e => `<span class="font-bold text-slate-900">${e.result}</span> (${e.desc})`).join("; ")}.</p>
                </div>
                <div class="p-2.5 bg-amber-50 rounded-xl border border-amber-200 text-[11px] font-bold text-amber-900">
                  ${item.tip}
                </div>
              </div>
            `).join("")}
          </div>
        </div>
      `;
    }

    // 2. BÁSCULA DE LAS PALABRAS LLANAS (10 PALABRAS + PASTILLAS SILÁBICAS)
    else if (activeTab === "llanas") {
      const samples = this.data.lab.llanasSamples.filter(s => {
        if (this.labState.llanasFilter === "tilde") return s.hasTilde;
        if (this.labState.llanasFilter === "trampa") return !s.hasTilde;
        return true;
      });
      const currentSample = this.data.lab.llanasSamples[this.labState.selectedLlanaIndex] || this.data.lab.llanasSamples[0];

      container.innerHTML = `
        <div class="space-y-6">
          <div class="p-6 bg-gradient-to-r from-orange-600 to-rose-600 rounded-3xl text-white shadow-md">
            <span class="text-xs font-black uppercase tracking-wider bg-black/20 px-3 py-1 rounded-full">
              Escáner Ortográfico de Sílaba Tónica
            </span>
            <h3 class="text-xl sm:text-2xl font-black mt-2">⚖️ La Báscula de las Palabras Llanas</h3>
            <p class="text-xs sm:text-sm text-orange-100 mt-1">Observa cómo se ilumina la penúltima sílaba (tónica) y descubre al instante por qué lleva o no tilde.</p>
          </div>

          <div class="card-playful p-6 space-y-4">
            <div class="flex flex-wrap items-center justify-between gap-2">
              <h4 class="text-base font-black text-slate-900">🔍 Escáner Silábico Interactivo (10 palabras clave)</h4>
              <div class="flex gap-1.5">
                <button onclick="app.setLlanasFilter('all')" class="classify-btn ${this.labState.llanasFilter === 'all' ? 'selected' : ''}">Todas</button>
                <button onclick="app.setLlanasFilter('tilde')" class="classify-btn ${this.labState.llanasFilter === 'tilde' ? 'selected' : ''}">Con tilde</button>
                <button onclick="app.setLlanasFilter('trampa')" class="classify-btn ${this.labState.llanasFilter === 'trampa' ? 'selected' : ''}">Sin tilde / Trampas</button>
              </div>
            </div>

            <div class="flex flex-wrap gap-2">
              ${samples.map(s => {
                const origIdx = this.data.lab.llanasSamples.indexOf(s);
                const isActive = origIdx === this.labState.selectedLlanaIndex;
                return `
                  <button onclick="app.selectLlanaSample(${origIdx})" class="word-toggle-btn ${isActive ? 'selected' : ''}">
                    <span>${s.word}</span>
                    <span class="text-xs ${s.hasTilde ? 'text-emerald-700' : 'text-rose-700'}">${s.hasTilde ? '✓' : '✗'}</span>
                  </button>
                `;
              }).join("")}
            </div>

            <div class="p-5 rounded-2xl bg-slate-50 border-2 border-amber-200 text-center space-y-4 animate-pop">
              <div class="flex flex-wrap items-center justify-center gap-2">
                ${currentSample.syllables.map((syl, sIdx) => `
                  <span class="syllable-pill ${sIdx === currentSample.tonicIndex ? 'syllable-tonic' : ''}">
                    ${syl}
                  </span>
                `).join('<span class="text-slate-400 font-black">·</span>')}
              </div>
              <div class="flex flex-wrap items-center justify-center gap-2 text-xs font-black">
                <span class="px-3 py-1 rounded-full bg-amber-100 text-amber-900">Sílaba tónica: penúltima</span>
                <span class="px-3 py-1 rounded-full bg-slate-200 text-slate-800">Termina en: ${currentSample.ending}</span>
                <span class="px-3 py-1 rounded-full ${currentSample.hasTilde ? 'bg-emerald-100 text-emerald-800' : 'bg-rose-100 text-rose-800'}">
                  ${currentSample.hasTilde ? '✍️ SÍ lleva tilde' : '❌ NO lleva tilde'}
                </span>
              </div>
              <p class="text-xs sm:text-sm font-bold text-slate-700">
                <strong>Justificación formal de examen:</strong> ${currentSample.reason}
              </p>
            </div>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div class="card-playful p-5 border-emerald-200 bg-emerald-50/40">
              <span class="text-xs font-black uppercase text-emerald-800 bg-emerald-100 px-3 py-1 rounded-full">✍️ SÍ llevan tilde</span>
              <p class="text-xs font-bold text-slate-700 mt-3 mb-2">Cuando terminan en consonante DISTINTA de -n o -s:</p>
              <ul class="text-xs space-y-1 font-semibold text-slate-600">
                <li>• <strong>-l:</strong> ár-bol, fá-cil, di-fí-cil, tré-bol, más-til, á-ngel.</li>
                <li>• <strong>-z:</strong> lá-piz, cá-liz, Gó-mez, Ra-mí-rez.</li>
                <li>• <strong>-d:</strong> cés-ped, hués-ped.</li>
                <li>• <strong>-r:</strong> lí-der, ca-rác-ter, háms-ter, crá-ter.</li>
                <li>• <strong>-x:</strong> tó-rax, Fé-lix.</li>
              </ul>
            </div>

            <div class="card-playful p-5 border-rose-200 bg-rose-50/40">
              <span class="text-xs font-black uppercase text-rose-800 bg-rose-100 px-3 py-1 rounded-full">❌ NO llevan tilde</span>
              <p class="text-xs font-bold text-slate-700 mt-3 mb-2">Cuando terminan en vocal, en -n o en -s:</p>
              <ul class="text-xs space-y-1 font-semibold text-slate-600">
                <li>• <strong>Vocal:</strong> fa-ro-la, ve-le-ro, ven-ta-na, li-bro.</li>
                <li>• <strong>-s:</strong> lu-nes, ti-je-ras, cri-sis, can-tas.</li>
                <li>• <strong>-n:</strong> can-tan, bai-lan.</li>
                <li class="pt-2 text-rose-900 font-black">• ⚠️ ¡ALERTA TRAMPA!: <em>examen, origen, joven, volumen</em> terminan en -n, ¡NO llevan tilde!</li>
              </ul>
            </div>
          </div>
        </div>
      `;
    }

    // 3. RADAR DE DEMOSTRATIVOS + CONSTRUCTOR DE ORACIONES
    else if (activeTab === "demostrativos") {
      const tabData = this.data.lab.tabs.find(t => t.id === "demostrativos");
      const db = this.labState.demoBuilder;
      const demoMap = {
        cerca: { ms: ["este", "cuaderno que tengo en la mano"], fs: ["esta", "mochila que llevo puesta"], mp: ["estos", "lápices de aquí al lado"], fp: ["estas", "gafas que sostengo"] },
        media: { ms: ["ese", "cuaderno que tienes ahí"], fs: ["esa", "mochila de tu silla"], mp: ["esos", "lápices que están ahí contigo"], fp: ["esas", "gafas sobre tu mesa"] },
        lejos: { ms: ["aquel", "pico nevado allí al fondo"], fs: ["aquella", "montaña lejana en el horizonte"], mp: ["aquellos", "árboles del otro lado del río"], fp: ["aquellas", "nubes altas del cielo"] }
      };
      const key = db.gender + db.number;
      const [word, tail] = demoMap[db.distance][key];
      const distName = db.distance === "cerca" ? "Cercanía 📍" : db.distance === "media" ? "Distancia media 🚶" : "Lejanía 🏔️";
      const genName = db.gender === "m" ? "Masculino" : "Femenino";
      const numName = db.number === "s" ? "Singular" : "Plural";

      container.innerHTML = `
        <div class="space-y-6">
          <div class="p-6 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-3xl text-white shadow-md">
            <span class="text-xs font-black uppercase tracking-wider bg-black/20 px-3 py-1 rounded-full">
              Mapa Espacial 3D
            </span>
            <h3 class="text-xl sm:text-2xl font-black mt-2">🧭 El Radar de los Demostrativos</h3>
            <p class="text-xs sm:text-sm text-indigo-100 mt-1">Explora las tres distancias y construye oraciones combinando distancia, género y número.</p>
          </div>

          <!-- Constructor Interactivo de Demostrativos -->
          <div class="card-playful p-6 space-y-4 border-2 border-indigo-200">
            <h4 class="text-base font-black text-slate-900">🎯 Constructor de Oraciones y Análisis Morfológico</h4>
            <div class="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
              <div>
                <p class="font-black uppercase text-slate-500 mb-2">1. Distancia:</p>
                <div class="flex flex-wrap gap-1.5">
                  <button onclick="app.setDemoBuilder('distance','cerca')" class="classify-btn ${db.distance === 'cerca' ? 'selected' : ''}">📍 Cercanía</button>
                  <button onclick="app.setDemoBuilder('distance','media')" class="classify-btn ${db.distance === 'media' ? 'selected' : ''}">🚶 Media</button>
                  <button onclick="app.setDemoBuilder('distance','lejos')" class="classify-btn ${db.distance === 'lejos' ? 'selected' : ''}">🏔️ Lejanía</button>
                </div>
              </div>
              <div>
                <p class="font-black uppercase text-slate-500 mb-2">2. Género:</p>
                <div class="flex flex-wrap gap-1.5">
                  <button onclick="app.setDemoBuilder('gender','m')" class="classify-btn ${db.gender === 'm' ? 'selected' : ''}">Masculino</button>
                  <button onclick="app.setDemoBuilder('gender','f')" class="classify-btn ${db.gender === 'f' ? 'selected' : ''}">Femenino</button>
                </div>
              </div>
              <div>
                <p class="font-black uppercase text-slate-500 mb-2">3. Número:</p>
                <div class="flex flex-wrap gap-1.5">
                  <button onclick="app.setDemoBuilder('number','s')" class="classify-btn ${db.number === 's' ? 'selected' : ''}">Singular</button>
                  <button onclick="app.setDemoBuilder('number','p')" class="classify-btn ${db.number === 'p' ? 'selected' : ''}">Plural</button>
                </div>
              </div>
            </div>
            <div class="p-5 rounded-2xl bg-indigo-50 border border-indigo-200 text-center space-y-2">
              <p class="text-lg sm:text-xl font-black text-slate-900">
                «Mira <span class="px-2.5 py-0.5 rounded-lg bg-indigo-600 text-white">${word}</span> ${tail}»
              </p>
              <p class="text-xs font-bold text-indigo-800">
                Análisis: Demostrativo · ${genName} · ${numName} · Expresa ${distName}
              </p>
            </div>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
            ${tabData.distances.map(d => `
              <div class="card-playful p-5 space-y-4 hover:border-indigo-300">
                <div class="border-b border-slate-200 pb-3">
                  <h4 class="text-base font-black text-slate-900">${d.zone}</h4>
                  <p class="text-xs text-slate-500 font-semibold">${d.where}</p>
                </div>
                <div class="space-y-1.5 text-xs font-bold text-slate-700">
                  <p>Masc. Sing: <span class="text-indigo-600 font-black">${d.forms.mascSing}</span></p>
                  <p>Fem. Sing: <span class="text-indigo-600 font-black">${d.forms.femSing}</span></p>
                  <p>Masc. Plur: <span class="text-indigo-600 font-black">${d.forms.mascPlur}</span></p>
                  <p>Fem. Plur: <span class="text-indigo-600 font-black">${d.forms.femPlur}</span></p>
                  <p>Neutro: <span class="text-purple-600 font-black">${d.forms.neutro}</span></p>
                </div>
                <div class="p-3 bg-indigo-50 rounded-xl text-xs text-indigo-900 italic">
                  "${d.example}"
                </div>
              </div>
            `).join("")}
          </div>

          <div class="card-playful p-5 bg-purple-50/50 border-purple-200 text-xs sm:text-sm text-purple-950 font-semibold space-y-1">
            <p class="font-black text-purple-900">✨ Formas Neutras (esto, eso, aquello):</p>
            <p>Se usan para señalar algo sin nombrar el sustantivo (<em>¿Qué es esto?</em>, <em>Eso me encanta</em>). Funcionan siempre solas y <strong>jamás llevan tilde</strong>.</p>
          </div>
        </div>
      `;
    }

    // 4. TALLER DEL ANUNCIO PUBLICITARIO (CON PLANTILLAS, ICONO Y COMPROBADOR)
    else if (activeTab === "publicidad") {
      const ad = this.labState.adBuilder;
      const checks = [
        { label: "Titular", ok: ad.product.trim().length >= 3 },
        { label: "Imagen", ok: !!ad.icon },
        { label: "Características", ok: ad.feature.trim().length >= 12 },
        { label: "Eslogan", ok: ad.eslogan.trim().length >= 8 },
        { label: "Contacto/Precio", ok: ad.price.trim().length >= 5 }
      ];
      const okCount = checks.filter(c => c.ok).length;

      container.innerHTML = `
        <div class="space-y-6">
          <div class="p-6 bg-gradient-to-r from-amber-600 to-rose-600 rounded-3xl text-white shadow-md">
            <span class="text-xs font-black uppercase tracking-wider bg-black/20 px-3 py-1 rounded-full">
              Taller de Creatividad Publicitaria
            </span>
            <h3 class="text-xl sm:text-2xl font-black mt-2">📢 La Agencia de Publicidad de Olivia</h3>
            <p class="text-xs sm:text-sm text-amber-100 mt-1">Prueba una plantilla o inventa tu propio anuncio comprobando que tiene los 5 elementos clave.</p>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div class="card-playful p-6 space-y-4">
              <div>
                <p class="text-xs font-black uppercase text-amber-800 mb-2">✨ Plantillas rápidas de inspiración:</p>
                <div class="flex flex-wrap gap-1.5">
                  ${this.data.lab.adPresets.map((p, pIdx) => `
                    <button onclick="app.applyAdPreset(${pIdx})" class="classify-btn">${p.icon} ${p.name}</button>
                  `).join("")}
                </div>
              </div>

              <div>
                <label class="block text-xs font-black uppercase text-slate-700 mb-1">Icono / Ilustración:</label>
                <div class="flex flex-wrap gap-1.5">
                  ${this.data.lab.adIcons.map(ic => `
                    <button onclick="app.updateAdPreview('icon', '${ic}')" class="classify-btn ${ad.icon === ic ? 'selected' : ''}">${ic}</button>
                  `).join("")}
                </div>
              </div>

              <div>
                <label class="block text-xs font-black uppercase text-slate-700 mb-1">1. Nombre / Titular:</label>
                <input type="text" id="ad-title" value="${this.escapeHtml(ad.product)}" oninput="app.updateAdPreview('product', this.value)" class="w-full px-4 py-2.5 rounded-xl border-2 border-slate-200 text-sm font-bold">
              </div>
              <div>
                <label class="block text-xs font-black uppercase text-slate-700 mb-1">2. Características y Ventajas:</label>
                <textarea id="ad-feature" oninput="app.updateAdPreview('feature', this.value)" class="w-full px-4 py-2.5 rounded-xl border-2 border-slate-200 text-sm font-bold" rows="2">${this.escapeHtml(ad.feature)}</textarea>
              </div>
              <div>
                <label class="block text-xs font-black uppercase text-slate-700 mb-1">3. Eslogan Pegadizo:</label>
                <input type="text" id="ad-eslogan" value="${this.escapeHtml(ad.eslogan)}" oninput="app.updateAdPreview('eslogan', this.value)" class="w-full px-4 py-2.5 rounded-xl border-2 border-slate-200 text-sm font-bold">
              </div>
              <div>
                <label class="block text-xs font-black uppercase text-slate-700 mb-1">4. Punto de Venta / Precio:</label>
                <input type="text" id="ad-price" value="${this.escapeHtml(ad.price)}" oninput="app.updateAdPreview('price', this.value)" class="w-full px-4 py-2.5 rounded-xl border-2 border-slate-200 text-sm font-bold">
              </div>
            </div>

            <div class="space-y-4">
              <div class="card-playful p-6 bg-gradient-to-b from-amber-50 to-orange-50 border-2 border-amber-300 text-center flex flex-col justify-between shadow-md" id="ad-cartel-preview">
                <div>
                  <span class="text-[10px] font-black uppercase tracking-widest text-amber-800 bg-amber-200 px-3 py-1 rounded-full">¡Gran Novedad Exclusiva!</span>
                  <h3 class="text-2xl font-black text-slate-900 mt-3" id="prev-product">${this.escapeHtml(ad.product)}</h3>
                  <div id="prev-icon" class="w-24 h-24 mx-auto my-4 rounded-2xl bg-white border-2 border-amber-300 flex items-center justify-center text-5xl shadow-sm">
                    ${ad.icon}
                  </div>
                  <p class="text-xs text-slate-700 font-semibold px-4" id="prev-feature">${this.escapeHtml(ad.feature)}</p>
                </div>
                <div class="mt-6 pt-4 border-t border-amber-200">
                  <p class="text-base font-black text-amber-800 italic" id="prev-eslogan">"${this.escapeHtml(ad.eslogan)}"</p>
                  <p class="text-[11px] font-bold text-slate-500 mt-2" id="prev-price">📍 ${this.escapeHtml(ad.price)}</p>
                </div>
              </div>

              <!-- Medidor de completitud -->
              <div class="card-playful p-4 space-y-2" id="ad-completeness">
                <p class="text-xs font-black text-slate-800">Checklist del Anuncio (${okCount}/5 elementos):</p>
                <div class="flex flex-wrap gap-1.5">
                  ${checks.map(c => `<span class="text-[11px] font-bold px-2.5 py-0.5 rounded-full ${c.ok ? 'bg-emerald-100 text-emerald-800' : 'bg-slate-100 text-slate-500'}">${c.ok ? '✓' : '○'} ${c.label}</span>`).join("")}
                </div>
              </div>
            </div>
          </div>

          <div class="card-playful p-6">
            <h4 class="text-base font-black text-slate-900 mb-4 flex items-center gap-2">
              <span>📖</span> <span>Las 4 Obras Narrativas Clave de 4.º</span>
            </h4>
            <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3 text-xs">
              <div class="p-4 bg-slate-50 rounded-2xl border border-slate-200">
                <p class="font-black text-amber-800 text-sm">1. El Cuento</p>
                <p class="text-slate-600 mt-1">Relato breve de ficción con pocos personajes y argumento sencillo.</p>
              </div>
              <div class="p-4 bg-slate-50 rounded-2xl border border-slate-200">
                <p class="font-black text-indigo-800 text-sm">2. La Novela</p>
                <p class="text-slate-600 mt-1">Narración extensa y compleja, dividida en capítulos con varios personajes.</p>
              </div>
              <div class="p-4 bg-slate-50 rounded-2xl border border-slate-200">
                <p class="font-black text-emerald-800 text-sm">3. La Fábula</p>
                <p class="text-slate-600 mt-1">Historia corta con animales que hablan y una moraleja didáctica final.</p>
              </div>
              <div class="p-4 bg-slate-50 rounded-2xl border border-slate-200">
                <p class="font-black text-purple-800 text-sm">4. La Leyenda</p>
                <p class="text-slate-600 mt-1">Relato tradicional sobre lugares reales con elementos mágicos y populares.</p>
              </div>
            </div>
          </div>
        </div>
      `;
    }
  }

  getRootsForPrefix(prefix) {
    const tabData = this.data.lab.tabs.find(t => t.id === "prefijos");
    const item = tabData.items.find(i => i.prefix === prefix) || tabData.items[0];
    return item.examples;
  }

  selectLabPrefix(prefix) {
    this.labState.selectedPrefix = prefix;
    const roots = this.getRootsForPrefix(prefix);
    this.labState.selectedRoot = roots[0] ? roots[0].root : "";
    if (window.soundManager) window.soundManager.playClick();
    this.renderLab();
  }

  selectLabRoot(root) {
    this.labState.selectedRoot = root;
    if (window.soundManager) window.soundManager.playClick();
    this.renderLab();
  }

  selectTrapWord(idx) {
    this.labState.selectedTrapIndex = idx;
    if (window.soundManager) window.soundManager.playClick();
    this.renderLab();
  }

  setLlanasFilter(f) {
    this.labState.llanasFilter = f;
    const firstMatch = this.data.lab.llanasSamples.findIndex(s => f === "all" ? true : (f === "tilde" ? s.hasTilde : !s.hasTilde));
    if (firstMatch !== -1) this.labState.selectedLlanaIndex = firstMatch;
    if (window.soundManager) window.soundManager.playClick();
    this.renderLab();
  }

  selectLlanaSample(idx) {
    this.labState.selectedLlanaIndex = idx;
    if (window.soundManager) window.soundManager.playClick();
    this.renderLab();
  }

  setDemoBuilder(field, val) {
    this.labState.demoBuilder[field] = val;
    if (window.soundManager) window.soundManager.playClick();
    this.renderLab();
  }

  applyAdPreset(idx) {
    const p = this.data.lab.adPresets[idx];
    if (!p) return;
    this.labState.adBuilder = {
      icon: p.icon,
      product: p.product,
      feature: p.feature,
      eslogan: p.eslogan,
      price: p.price
    };
    if (window.soundManager) window.soundManager.playClick();
    this.renderLab();
  }

  renderPrefixResult() {
    const tabData = this.data.lab.tabs.find(t => t.id === "prefijos");
    const item = tabData.items.find(i => i.prefix === this.labState.selectedPrefix);
    if (!item) return "";

    const ex = item.examples.find(e => e.root === this.labState.selectedRoot) || item.examples[0];
    if (!ex) return "";

    return `
      <div class="inline-flex items-center gap-3 bg-amber-100/70 border-2 border-amber-300 px-6 py-4 rounded-3xl animate-pop">
        <span class="text-2xl font-black text-amber-800">${this.labState.selectedPrefix}</span>
        <span class="text-xl font-bold text-slate-400">+</span>
        <span class="text-2xl font-black text-slate-800">${ex.root}</span>
        <span class="text-xl font-bold text-slate-400">=</span>
        <span class="text-3xl font-black text-amber-700 bg-white px-4 py-2 rounded-2xl shadow-xs border border-amber-300">${ex.result}</span>
      </div>
      <p class="text-xs sm:text-sm font-semibold text-slate-600 mt-3">
        Significado derivado: <strong>${ex.desc}</strong> (${item.meaning})
      </p>
    `;
  }

  updateAdPreview(field, val) {
    this.labState.adBuilder[field] = val;
    if (field === "icon") {
      if (window.soundManager) window.soundManager.playClick();
      this.renderLab();
      return;
    }
    const el = document.getElementById(`prev-${field}`);
    if (el) {
      if (field === "eslogan") el.textContent = `"${val}"`;
      else if (field === "price") el.textContent = `📍 ${val}`;
      else el.textContent = val;
    }
    const comp = document.getElementById("ad-completeness");
    if (comp) {
      const ad = this.labState.adBuilder;
      const checks = [
        { label: "Titular", ok: ad.product.trim().length >= 3 },
        { label: "Imagen", ok: !!ad.icon },
        { label: "Características", ok: ad.feature.trim().length >= 12 },
        { label: "Eslogan", ok: ad.eslogan.trim().length >= 8 },
        { label: "Contacto/Precio", ok: ad.price.trim().length >= 5 }
      ];
      const okCount = checks.filter(c => c.ok).length;
      comp.innerHTML = `
        <p class="text-xs font-black text-slate-800">Checklist del Anuncio (${okCount}/5 elementos):</p>
        <div class="flex flex-wrap gap-1.5">
          ${checks.map(c => `<span class="text-[11px] font-bold px-2.5 py-0.5 rounded-full ${c.ok ? 'bg-emerald-100 text-emerald-800' : 'bg-slate-100 text-slate-500'}">${c.ok ? '✓' : '○'} ${c.label}</span>`).join("")}
        </div>
      `;
    }
  }

  // ===========================================================================
  // VISTA 7: ESQUEMAS VISUALES Y DIPLOMA
  // ===========================================================================
  renderCheatsheet() {
    const container = document.getElementById("cheatsheet-cards");
    if (container) {
      container.innerHTML = this.data.summaryCards.map(c => `
        <div class="card-playful p-6 border-2 ${c.color} flex flex-col justify-between gap-4">
          <div>
            <h3 class="text-lg font-black mb-3">${c.title}</h3>
            <ul class="space-y-2 text-xs sm:text-sm">
              ${c.content.map(li => {
                const formatted = li.replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>").replace(/\*([^*]+)\*/g, "<em>$1</em>");
                return `<li class="leading-relaxed">• ${formatted}</li>`;
              }).join("")}
            </ul>
          </div>
          ${c.examTip ? `
            <div class="p-3 rounded-xl bg-white/80 border border-slate-200 text-xs font-bold text-slate-800">
              💡 <strong>Truco de examen:</strong> ${c.examTip.replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>").replace(/\*([^*]+)\*/g, "<em>$1</em>")}
            </div>
          ` : ""}
        </div>
      `).join("");
    }

    const dipName = document.getElementById("diploma-student");
    const dipInput = document.getElementById("diploma-name-input");
    const dipGrade = document.getElementById("diploma-grade");
    const dipDate = document.getElementById("diploma-date");
    const dipStars = document.getElementById("diploma-stars");

    if (dipName) dipName.textContent = this.studentName;
    if (dipInput && dipInput.value !== this.studentName) dipInput.value = this.studentName;
    if (dipGrade) dipGrade.textContent = (this.examState.lastScore !== null) ? `${this.examState.lastScore} / 10` : "10 / 10";
    if (dipDate) {
      const now = new Date();
      dipDate.textContent = now.toLocaleDateString("es-ES", { day: "numeric", month: "long", year: "numeric" });
    }
    if (dipStars) dipStars.textContent = `${this.stars} estrellas ⭐`;
  }

  updateStudentName(name) {
    this.studentName = (name && name.trim()) ? name.trim() : "Olivia";
    const dipName = document.getElementById("diploma-student");
    if (dipName) dipName.textContent = this.studentName;
    this.saveState();
  }

  printDiploma() {
    if (window.soundManager) window.soundManager.playSuccess();
    window.print();
  }
}

// Inicialización cuando el DOM esté listo
document.addEventListener("DOMContentLoaded", () => {
  window.app = new LenguaApp();
});
