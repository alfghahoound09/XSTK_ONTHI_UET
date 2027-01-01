// =========================================================================
// 1. TRẠNG THÁI ỨNG DỤNG
// =========================================================================
const HISTORY_STORAGE_KEY = 'mat1052_exam_history_v1';
const LAST_EXAM_STORAGE_KEY = 'mat1052_last_exam_v1';
const MAX_HISTORY_ITEMS = 50;
const DEFAULT_TIMER_SECONDS = 90 * 60;
const EXAM_QUOTAS = [
  { key: 'w1_4', label: 'T1-4', count: 8 },
  { key: 'w5_8', label: 'T5-8', count: 8 },
  { key: 'w9_12', label: 'T9-12', count: 7 },
  { key: 'w13_15', label: 'T13-15', count: 7 }
];
const MCQ_SAMPLE_WEIGHT = 5;
const MCQ_SLIDE_WEIGHT = 2;
const MCQ_GK_WEIGHT = 1;
const ESSAY_SAMPLE_WEIGHT = 4;
const ESSAY_OTHER_WEIGHT = 1;

const state = {
  mode: 'exam',            // 'exam' | 'practice'
  activeTab: 'mcq',        // 'mcq' | 'essay'
  isRetryMode: false,
  retryLabel: '',
  isReviewMode: false,
  reviewLabel: '',
  reviewingAttemptId: null,
  lastSubmittedAttemptId: null,
  reviewFilter: 'all',     // 'all' | 'wrong' | 'unanswered' | 'correct'
  highlightEnabled: true,
  highlights: {},          // { [cardId]: [{ hlId, scope, start, end }] }
  nextHighlightSeq: 1,
  currentMcqs: [],         // 30 câu đã hợp nhất từ 4 bank (hoặc câu sai khi làm lại)
  currentEssays: [],       // 5 câu tự luận đã hợp nhất từ 4 bank (1 câu/nhóm)
  lastExamMcqIds: new Set(),
  lastExamEssayIds: new Set(),
  userAnswers: {},         // { mcqId: chosenOptionIndex }
  revealedMcqs: new Set(), // dùng cho chế độ Ôn tập
  revealedEssays: new Set(),
  essayScores: {},         // { essayId: 0..0.8 }
  submitted: false,
  timerTotalSeconds: DEFAULT_TIMER_SECONDS,
  timerSeconds: DEFAULT_TIMER_SECONDS,
  timerRunning: false,
  timerInterval: null,
  history: [],
  clearConfirmArmed: false,
  toastTimer: null
};

const letters = ['A', 'B', 'C', 'D'];
const scoreSteps = [0.0, 0.2, 0.4, 0.6, 0.8];
const BOOK_ICON_SVG = '<svg class="btn-icon" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"/></svg>';

// =========================================================================
// 2. HÀM TIỆN ÍCH
// =========================================================================
function shuffleArray(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function getScrollBehavior() {
  if (typeof window.matchMedia === 'function' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    return 'auto';
  }
  return 'smooth';
}

function syncHeaderOffset() {
  const header = document.querySelector ? document.querySelector('header') : null;
  if (!header || !document.documentElement.style || !header.offsetHeight) return;
  document.documentElement.style.setProperty('--header-offset', `${header.offsetHeight + 16}px`);
}

function formatTime(totalSec) {
  const safe = Math.max(0, totalSec);
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

function formatDurationLabel(seconds) {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  if (mins === 0) return `${secs} giây`;
  if (secs === 0) return `${mins} phút`;
  return `${mins} phút ${secs} giây`;
}

function formatDateTime(isoStr) {
  const d = new Date(isoStr);
  if (Number.isNaN(d.getTime())) return isoStr;
  return d.toLocaleString('vi-VN', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  });
}

function formatQuestionNo(num) {
  return String(num).padStart(2, '0');
}

function getEssayScoreSum() {
  let sum = 0;
  state.currentEssays.forEach(e => {
    sum += (state.essayScores[e.id] ?? 0);
  });
  return sum;
}

function getMcqStats() {
  let correct = 0;
  let wrong = 0;
  let unanswered = 0;
  state.currentMcqs.forEach(q => {
    const chosen = state.userAnswers[q.id];
    if (chosen === undefined) unanswered++;
    else if (chosen === q.correctIndex) correct++;
    else wrong++;
  });
  const total = state.currentMcqs.length;
  const maxScore = Number((total * 0.2).toFixed(1));
  const score = Number((correct * 0.2).toFixed(1));
  return { correct, wrong, unanswered, total, score, maxScore };
}

function getWrongOrUnansweredMcqs() {
  return state.currentMcqs.filter(q => state.userAnswers[q.id] !== q.correctIndex);
}

function showToast(message, variant = 'info') {
  const el = document.getElementById('toast-banner');
  if (!el) return;
  el.textContent = message;
  el.className = variant === 'warn'
    ? 'toast-banner is-warn'
    : variant === 'error'
      ? 'toast-banner is-error'
      : 'toast-banner';
  if (state.toastTimer) clearTimeout(state.toastTimer);
  state.toastTimer = setTimeout(() => {
    el.classList.add('hidden');
  }, 3400);
}

function renderMathInElementSafe(el) {
  if (!el || typeof window.renderMathInElement !== 'function') return;
  try {
    window.renderMathInElement(el, {
      delimiters: [
        { left: '$$', right: '$$', display: true },
        { left: '$', right: '$', display: false }
      ],
      throwOnError: false,
      strict: false
    });
  } catch (e) { }
}

function canUseLatexQuestions() {
  return typeof window.renderMathInElement === 'function'
    && typeof QUESTIONS_LATEX !== 'undefined';
}

function canUseLatexExplanations() {
  return typeof window.renderMathInElement === 'function'
    && typeof LATEX_EXPLANATIONS !== 'undefined';
}

function formatStepBody(raw) {
  return raw
    .trim()
    .split(/\n{2,}/)
    .map(block => `<p class="step-para">${block.trim()}</p>`)
    .join('');
}

function buildSolutionMarkup(id, fallbackHtml, preloadedEntry = null) {
  const entry = preloadedEntry || (typeof LATEX_EXPLANATIONS !== 'undefined' ? LATEX_EXPLANATIONS[id] : null);
  if (typeof window.renderMathInElement === 'function' && entry && Array.isArray(entry.steps)) {
    const stepsHtml = entry.steps.map((step, i) => `
      <div class="solution-step">
        <div class="solution-step-head">
          <span class="step-badge">Bước ${i + 1}</span>
          <span class="step-label">${step.label}</span>
        </div>
        <div class="step-body">${formatStepBody(step.body)}</div>
      </div>
    `).join('');
    const noteHtml = entry.note
      ? `<div class="solution-note"><strong>Lưu ý ôn thi:</strong> ${entry.note}</div>`
      : '';
    return `<div class="solution-steps">${stepsHtml}</div>${noteHtml}`;
  }
  return fallbackHtml;
}

function updateTimerUI() {
  const display = document.getElementById('timer-display');
  const btn = document.getElementById('btn-timer-toggle');
  const bar = document.getElementById('timer-bar-fill');
  const totalLabel = document.getElementById('timer-total-label');

  display.textContent = formatTime(state.timerSeconds);
  if (totalLabel) totalLabel.textContent = `${Math.round(state.timerTotalSeconds / 60)} phút`;

  const ratio = state.timerTotalSeconds > 0
    ? Math.max(0, Math.min(100, (state.timerSeconds / state.timerTotalSeconds) * 100))
    : 0;

  let stateCls = '';
  if (state.timerSeconds <= Math.min(300, state.timerTotalSeconds * 0.2)) stateCls = 'is-danger';
  else if (state.timerSeconds <= Math.min(600, state.timerTotalSeconds * 0.35)) stateCls = 'is-warn';

  display.className = stateCls ? `timer-clock ${stateCls}` : 'timer-clock';
  if (bar) {
    bar.className = stateCls ? `progress-fill ${stateCls}` : 'progress-fill';
    if (bar.style) bar.style.width = `${ratio}%`;
  }
  btn.textContent = state.timerRunning ? 'Tạm dừng' : 'Bắt đầu';
}

function toggleTimer() {
  if (state.isReviewMode) return;
  if (state.timerRunning) {
    clearInterval(state.timerInterval);
    state.timerRunning = false;
  } else {
    if (state.timerSeconds <= 0) state.timerSeconds = state.timerTotalSeconds;
    state.timerRunning = true;
    state.timerInterval = setInterval(() => {
      if (state.timerSeconds > 0) {
        state.timerSeconds--;
        updateTimerUI();
      } else {
        clearInterval(state.timerInterval);
        state.timerRunning = false;
        updateTimerUI();
        if (!state.submitted) submitExam();
      }
    }, 1000);
  }
  updateTimerUI();
}

function resetTimer(customTotalSeconds) {
  clearInterval(state.timerInterval);
  state.timerRunning = false;
  if (typeof customTotalSeconds === 'number' && customTotalSeconds > 0) {
    state.timerTotalSeconds = customTotalSeconds;
  }
  state.timerSeconds = state.timerTotalSeconds;
  updateTimerUI();
}

function updateThemeUI() {
  const isDark = document.documentElement.classList.contains('dark');
  const btn = document.getElementById('btn-theme-toggle');
  const iconEl = document.getElementById('theme-icon');
  const labelEl = document.getElementById('theme-label');

  btn.setAttribute('aria-pressed', String(isDark));
  btn.setAttribute('aria-label', isDark ? 'Chuyển sang chế độ sáng' : 'Chuyển sang chế độ tối');

  if (isDark) {
    iconEl.innerHTML = '<svg class="btn-icon" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z"/></svg>';
    labelEl.textContent = 'Sáng';
  } else {
    iconEl.innerHTML = '<svg class="btn-icon" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"/></svg>';
    labelEl.textContent = 'Tối';
  }
}

function toggleTheme() {
  const isDark = document.documentElement.classList.toggle('dark');
  try {
    localStorage.setItem('mat1052_theme', isDark ? 'dark' : 'light');
  } catch (e) { }
  updateThemeUI();
}

function enhanceCodeBlocks(container) {
  if (!container.querySelectorAll) return;
  container.querySelectorAll('pre.code-block').forEach(pre => {
    pre.setAttribute('tabindex', '0');
    pre.setAttribute('role', 'region');
    pre.setAttribute('aria-label', 'Đoạn mã minh họa');
  });
}

function focusButton(root, selector) {
  if (!root || !root.querySelector) return;
  const target = root.querySelector(selector);
  if (target && typeof target.focus === 'function') target.focus();
}

// =========================================================================
// 3. TẠO ĐỀ MỚI (HỢP NHẤT 4 BANK, CÂN BẰNG 4 KHỐI TUẦN, CHỐNG LẶP ĐỀ TRƯỚC)
// =========================================================================
function getMcqWeekBlock(q) {
  const match = String(q.tag || '').match(/Tuần\s+(\d+)/i);
  const week = match ? Number(match[1]) : (q.group === 'late' ? 9 : 1);
  if (week <= 4) return 'w1_4';
  if (week <= 8) return 'w5_8';
  if (week <= 12) return 'w9_12';
  return 'w13_15';
}

function loadLastExamIds() {
  try {
    const raw = localStorage.getItem(LAST_EXAM_STORAGE_KEY);
    if (!raw) return { mcqIds: new Set(), essayIds: new Set() };
    const parsed = JSON.parse(raw);
    return {
      mcqIds: new Set(Array.isArray(parsed.mcqIds) ? parsed.mcqIds : []),
      essayIds: new Set(Array.isArray(parsed.essayIds) ? parsed.essayIds : [])
    };
  } catch (e) {
    return { mcqIds: new Set(), essayIds: new Set() };
  }
}

function persistLastExamIds() {
  try {
    localStorage.setItem(LAST_EXAM_STORAGE_KEY, JSON.stringify({
      mcqIds: [...state.lastExamMcqIds],
      essayIds: [...state.lastExamEssayIds]
    }));
  } catch (e) { }
}

function pickWithoutImmediateRepeat(pool, count, prevIdsSet) {
  const fresh = pool.filter(item => !prevIdsSet.has(item.id));
  const seen = pool.filter(item => prevIdsSet.has(item.id));
  const picked = shuffleArray(fresh).slice(0, count);
  if (picked.length < count) {
    const needed = count - picked.length;
    picked.push(...shuffleArray(seen).slice(0, needed));
  }
  return picked;
}

function isSampleMcq(q) {
  return /Mẫu/i.test(String(q && q.tag ? q.tag : ''));
}

function isSlideMcq(q) {
  return /Slide|Notebook/i.test(String(q && q.tag ? q.tag : ''));
}

function getMcqWeight(q) {
  if (isSampleMcq(q)) return MCQ_SAMPLE_WEIGHT;
  if (isSlideMcq(q)) return MCQ_SLIDE_WEIGHT;
  return MCQ_GK_WEIGHT;
}

function isSampleEssay(e) {
  return /Mẫu\s+\d/i.test(String(e && e.tag ? e.tag : ''));
}

function getEssayWeight(e) {
  return isSampleEssay(e) ? ESSAY_SAMPLE_WEIGHT : ESSAY_OTHER_WEIGHT;
}

function pickWeightedSample(pool, count, getWeight) {
  const remaining = [...pool];
  const picked = [];
  while (picked.length < count && remaining.length > 0) {
    const totalWeight = remaining.reduce((sum, item) => sum + Math.max(0, getWeight(item)), 0);
    let idx = 0;
    if (totalWeight <= 0) {
      idx = Math.floor(Math.random() * remaining.length);
    } else {
      let r = Math.random() * totalWeight;
      for (let i = 0; i < remaining.length; i++) {
        r -= Math.max(0, getWeight(remaining[i]));
        if (r <= 0) {
          idx = i;
          break;
        }
      }
    }
    picked.push(remaining.splice(idx, 1)[0]);
  }
  return picked;
}

function pickWeightedWithoutImmediateRepeat(pool, count, prevIdsSet, getWeight) {
  const fresh = pool.filter(item => !prevIdsSet.has(item.id));
  const seen = pool.filter(item => prevIdsSet.has(item.id));
  const picked = pickWeightedSample(fresh, count, getWeight);
  if (picked.length < count) {
    picked.push(...pickWeightedSample(seen, count - picked.length, getWeight));
  }
  return picked;
}

function hydrateMcqFromBanks(q) {
  const qLatexMap = typeof QUESTIONS_LATEX !== 'undefined' ? QUESTIONS_LATEX : {};
  const expLatexMap = typeof LATEX_EXPLANATIONS !== 'undefined' ? LATEX_EXPLANATIONS : {};
  const qLatex = qLatexMap[q.id] || null;
  const hasValidLatexOpts = Boolean(
    qLatex && Array.isArray(qLatex.options) && qLatex.options.length === q.options.length
  );

  const indexed = q.options.map((text, idx) => ({
    text,
    latexText: hasValidLatexOpts ? qLatex.options[idx] : null,
    origIdx: idx,
    isCorrect: idx === q.answer
  }));
  const shuffled = shuffleArray(indexed);

  return {
    ...q,
    weekBlock: getMcqWeekBlock(q),
    latexQuestion: qLatex && qLatex.question ? qLatex.question : null,
    latexExplanation: expLatexMap[q.id] || null,
    shuffledOptions: shuffled.map(o => o.text),
    shuffledLatexOptions: shuffled.map(o => o.latexText),
    shuffledOptionOrder: shuffled.map(o => o.origIdx),
    correctIndex: shuffled.findIndex(o => o.isCorrect)
  };
}

function hydrateEssayFromBanks(e) {
  const qLatexMap = typeof QUESTIONS_LATEX !== 'undefined' ? QUESTIONS_LATEX : {};
  const expLatexMap = typeof LATEX_EXPLANATIONS !== 'undefined' ? LATEX_EXPLANATIONS : {};
  const eLatex = qLatexMap[e.id] || null;
  return {
    ...e,
    latexTitle: eLatex && eLatex.title ? eLatex.title : null,
    latexPrompt: eLatex && eLatex.prompt ? eLatex.prompt : null,
    latexSolution: expLatexMap[e.id] || null
  };
}

function shuffleMcqOptions(q) {
  return hydrateMcqFromBanks(q);
}

function generateNewExam() {
  // Gom câu hỏi theo 4 khối tuần (Tuần 1-4: 8, 5-8: 8, 9-12: 7, 13-15: 7 = 30 câu)
  const buckets = { w1_4: [], w5_8: [], w9_12: [], w13_15: [] };
  MCQ_BANK.forEach(q => {
    buckets[getMcqWeekBlock(q)].push(q);
  });

  const pickedMcqs = [];
  const pickedIds = new Set();
  EXAM_QUOTAS.forEach(quota => {
    const chosen = pickWeightedWithoutImmediateRepeat(
      buckets[quota.key],
      quota.count,
      state.lastExamMcqIds,
      getMcqWeight
    );
    chosen.forEach(q => {
      pickedMcqs.push(q);
      pickedIds.add(q.id);
    });
  });

  // Bù câu nếu một khối tuần nào đó trong tương lai có ít hơn định mức
  const targetTotal = Math.min(30, MCQ_BANK.length);
  if (pickedMcqs.length < targetTotal) {
    const remaining = MCQ_BANK.filter(q => !pickedIds.has(q.id));
    pickedMcqs.push(
      ...pickWeightedWithoutImmediateRepeat(
        remaining,
        targetTotal - pickedMcqs.length,
        state.lastExamMcqIds,
        getMcqWeight
      )
    );
  }

  state.isRetryMode = false;
  state.retryLabel = '';
  state.isReviewMode = false;
  state.reviewLabel = '';
  state.reviewingAttemptId = null;
  state.lastSubmittedAttemptId = null;
  state.reviewFilter = 'all';
  state.highlights = {};
  state.currentMcqs = shuffleArray(pickedMcqs).map(hydrateMcqFromBanks);

  // Rút 1 câu tự luận từ mỗi nhóm (5 nhóm, tổng 5 câu), ưu tiên câu gắn Mẫu ôn thi hơn câu cũ và tránh lặp đề liền trước
  const essays = [];
  for (let g = 1; g <= 5; g++) {
    const groupPool = ESSAY_BANK.filter(e => e.group === g);
    const chosen = pickWeightedWithoutImmediateRepeat(groupPool, 1, state.lastExamEssayIds, getEssayWeight);
    if (chosen.length > 0) essays.push(hydrateEssayFromBanks(chosen[0]));
  }
  state.currentEssays = essays;

  // Lưu vết đề vừa rút để lần trộn kế tiếp không lặp lại câu cũ
  state.lastExamMcqIds = new Set(state.currentMcqs.map(q => q.id));
  state.lastExamEssayIds = new Set(state.currentEssays.map(e => e.id));
  persistLastExamIds();

  // Đặt lại trạng thái làm bài
  state.userAnswers = {};
  state.revealedMcqs = new Set();
  state.revealedEssays = new Set();
  state.essayScores = {};
  state.submitted = false;

  document.getElementById('score-banner').classList.add('hidden');
  resetTimer(DEFAULT_TIMER_SECONDS);
  renderAll();
}

function startRetrySession(mcqItems, sourceLabel) {
  if (!mcqItems || mcqItems.length === 0) {
    showToast('Không có câu sai hoặc chưa làm để ôn lại.', 'warn');
    return;
  }

  state.isRetryMode = true;
  state.retryLabel = sourceLabel;
  state.isReviewMode = false;
  state.reviewLabel = '';
  state.reviewingAttemptId = null;
  state.lastSubmittedAttemptId = null;
  state.reviewFilter = 'all';
  state.highlights = {};
  state.activeTab = 'mcq';
  state.currentMcqs = shuffleArray(mcqItems).map(shuffleMcqOptions);
  state.userAnswers = {};
  state.revealedMcqs = new Set();
  state.submitted = false;

  const dialog = document.getElementById('history-dialog');
  if (dialog && dialog.open && typeof dialog.close === 'function') dialog.close();

  document.getElementById('score-banner').classList.add('hidden');
  const retrySeconds = Math.min(DEFAULT_TIMER_SECONDS, Math.max(5, state.currentMcqs.length * 2) * 60);
  resetTimer(retrySeconds);
  renderAll();
  window.scrollTo({ top: 0, behavior: getScrollBehavior() });
  showToast(`Đã tạo bài làm lại gồm ${state.currentMcqs.length} câu.`);
}

function startRetryFromCurrent() {
  if (!state.submitted && state.mode === 'exam') {
    showToast('Hãy nộp bài trước khi lọc câu sai để làm lại.', 'warn');
    return;
  }
  const wrongList = state.submitted
    ? getWrongOrUnansweredMcqs()
    : state.currentMcqs.filter(q => state.userAnswers[q.id] !== undefined && state.userAnswers[q.id] !== q.correctIndex);
  if (wrongList.length === 0) {
    showToast(
      state.submitted
        ? 'Bạn đã làm đúng hết tất cả câu trắc nghiệm.'
        : 'Chưa có câu trả lời sai trong chế độ Ôn tập.',
      'info'
    );
    return;
  }
  const bankById = new Map(MCQ_BANK.map(q => [q.id, q]));
  const rawList = wrongList.map(q => bankById.get(q.id)).filter(Boolean);
  startRetrySession(rawList, `Làm lại ${rawList.length} câu sai từ bài hiện tại`);
}

function startRetryFromHistory(attemptId) {
  const attempt = state.history.find(item => item.id === attemptId);
  if (!attempt) return;
  const wrongIds = attempt.mcqs.filter(m => !m.isCorrect).map(m => m.id);
  const bankById = new Map(MCQ_BANK.map(q => [q.id, q]));
  const rawList = wrongIds.map(id => bankById.get(id)).filter(Boolean);
  startRetrySession(rawList, `Làm lại ${rawList.length} câu sai từ lần lưu ${formatDateTime(attempt.savedAt)}`);
}

function reconstructMcqForReview(saved, bankQ) {
  const qLatexMap = typeof QUESTIONS_LATEX !== 'undefined' ? QUESTIONS_LATEX : {};
  const expLatexMap = typeof LATEX_EXPLANATIONS !== 'undefined' ? LATEX_EXPLANATIONS : {};
  const qLatex = qLatexMap[bankQ.id] || null;
  const hasValidLatexOpts = Boolean(
    qLatex && Array.isArray(qLatex.options) && qLatex.options.length === bankQ.options.length
  );

  let optionOrder = null;
  if (Array.isArray(saved.shuffledOptionOrder) && saved.shuffledOptionOrder.length === bankQ.options.length) {
    optionOrder = saved.shuffledOptionOrder;
  } else if (Array.isArray(saved.shuffledOptions) && saved.shuffledOptions.length === bankQ.options.length) {
    const used = new Set();
    const mapped = saved.shuffledOptions.map(optText => {
      const idx = bankQ.options.findIndex((origText, i) => !used.has(i) && origText === optText);
      if (idx >= 0) {
        used.add(idx);
        return idx;
      }
      return -1;
    });
    if (mapped.every(idx => idx >= 0)) optionOrder = mapped;
  }

  if (optionOrder) {
    const correctIndex = optionOrder.findIndex(origIdx => origIdx === bankQ.answer);
    return {
      ...bankQ,
      weekBlock: getMcqWeekBlock(bankQ),
      latexQuestion: qLatex && qLatex.question ? qLatex.question : null,
      latexExplanation: expLatexMap[bankQ.id] || null,
      shuffledOptions: optionOrder.map(i => bankQ.options[i]),
      shuffledLatexOptions: optionOrder.map(i => (hasValidLatexOpts ? qLatex.options[i] : null)),
      shuffledOptionOrder: optionOrder,
      correctIndex: correctIndex >= 0 ? correctIndex : saved.correctIndex
    };
  }

  const fallbackOpts = Array.isArray(saved.shuffledOptions) ? saved.shuffledOptions : bankQ.options;
  return {
    ...bankQ,
    weekBlock: getMcqWeekBlock(bankQ),
    latexQuestion: qLatex && qLatex.question ? qLatex.question : null,
    latexExplanation: expLatexMap[bankQ.id] || null,
    shuffledOptions: fallbackOpts,
    shuffledLatexOptions: fallbackOpts.map(() => null),
    shuffledOptionOrder: null,
    correctIndex: Number.isInteger(saved.correctIndex) ? saved.correctIndex : bankQ.answer
  };
}

function openReviewAttempt(attemptId) {
  const attempt = state.history.find(item => item.id === attemptId);
  if (!attempt) return;

  const bankById = new Map(MCQ_BANK.map(q => [q.id, q]));
  const essayById = new Map(ESSAY_BANK.map(e => [e.id, e]));

  const restoredMcqs = [];
  const restoredAnswers = {};
  (attempt.mcqs || []).forEach(saved => {
    const bankQ = bankById.get(saved.id);
    if (!bankQ) return;
    restoredMcqs.push(reconstructMcqForReview(saved, bankQ));
    if (saved.chosenIndex !== null && saved.chosenIndex !== undefined) {
      restoredAnswers[bankQ.id] = saved.chosenIndex;
    }
  });

  if (restoredMcqs.length === 0) {
    showToast('Không khôi phục được câu hỏi nào từ bản ghi này.', 'error');
    return;
  }

  const restoredEssays = [];
  const restoredEssayScores = {};
  const revealedEssays = new Set();
  (attempt.essays || []).forEach(savedE => {
    const bankE = essayById.get(savedE.id);
    if (!bankE) return;
    restoredEssays.push(hydrateEssayFromBanks(bankE));
    restoredEssayScores[bankE.id] = typeof savedE.selfScore === 'number' ? savedE.selfScore : 0;
    revealedEssays.add(bankE.id);
  });

  if (state.timerRunning) {
    clearInterval(state.timerInterval);
    state.timerRunning = false;
  }

  const isRetryAttempt = attempt.mode === 'retry_wrong';
  const modeText = isRetryAttempt ? 'bài làm lại câu sai' : 'đề thi thử';
  const statusText = attempt.status === 'in_progress' ? ' (bản nháp)' : '';
  const durationText = formatDurationLabel(attempt.durationSeconds || 0);

  state.isReviewMode = true;
  state.isRetryMode = isRetryAttempt;
  state.retryLabel = '';
  state.reviewLabel = `Đang xem lại ${modeText}${statusText} lưu lúc ${formatDateTime(attempt.savedAt)} · Thời gian làm: ${durationText}`;
  state.reviewingAttemptId = attempt.id;
  state.lastSubmittedAttemptId = null;
  state.reviewFilter = 'all';
  state.highlights = {};
  state.activeTab = 'mcq';
  state.currentMcqs = restoredMcqs;
  state.currentEssays = isRetryAttempt ? [] : restoredEssays;
  state.userAnswers = restoredAnswers;
  state.revealedMcqs = new Set(restoredMcqs.map(q => q.id));
  state.revealedEssays = revealedEssays;
  state.essayScores = restoredEssayScores;
  state.submitted = true;
  state.timerTotalSeconds = DEFAULT_TIMER_SECONDS;
  state.timerSeconds = Math.max(0, attempt.durationSeconds || 0);

  closeHistoryDialog();
  updateTimerUI();
  updateScoreBanner();
  const banner = document.getElementById('score-banner');
  if (banner) banner.classList.remove('hidden');
  renderAll();
  window.scrollTo({ top: 0, behavior: getScrollBehavior() });
  showToast(`Đang mở lại ${modeText} (${restoredMcqs.length} câu).`);
}

// =========================================================================
// 4. LỊCH SỬ THI THỬ VÀ XUẤT JSON
// =========================================================================
function loadHistory() {
  try {
    const raw = localStorage.getItem(HISTORY_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch (e) {
    return [];
  }
}

function persistHistory() {
  try {
    localStorage.setItem(HISTORY_STORAGE_KEY, JSON.stringify(state.history));
  } catch (e) {
    showToast('Không thể ghi lịch sử vào localStorage.', 'error');
  }
}

function buildAttemptRecord() {
  const stats = getMcqStats();
  const essayScore = Number(getEssayScoreSum().toFixed(1));
  const includeEssay = !state.isRetryMode;
  const totalScore = includeEssay ? Number((stats.score + essayScore).toFixed(1)) : stats.score;
  const maxTotalScore = includeEssay ? Number((stats.maxScore + 4.0).toFixed(1)) : stats.maxScore;
  const elapsed = Math.max(0, state.timerTotalSeconds - state.timerSeconds);

  const now = new Date();
  return {
    id: `attempt_${now.getTime()}`,
    savedAt: now.toISOString(),
    mode: state.isRetryMode ? 'retry_wrong' : 'exam',
    status: state.submitted ? 'completed' : 'in_progress',
    title: state.isRetryMode
      ? `Làm lại câu sai (${stats.total} câu)`
      : `Đề thi thử (${stats.total} câu)`,
    durationSeconds: elapsed,
    summary: {
      mcqCorrect: stats.correct,
      mcqWrong: stats.wrong,
      mcqUnanswered: stats.unanswered,
      mcqTotal: stats.total,
      mcqScore: stats.score,
      mcqMaxScore: stats.maxScore,
      essayScore: includeEssay ? essayScore : 0,
      essayMaxScore: includeEssay ? 4.0 : 0,
      totalScore,
      maxTotalScore
    },
    mcqs: state.currentMcqs.map(q => {
      const chosen = state.userAnswers[q.id];
      const chosenIndex = chosen === undefined ? null : chosen;
      return {
        id: q.id,
        tag: q.tag,
        chosenIndex,
        correctIndex: q.correctIndex,
        isCorrect: chosenIndex === q.correctIndex,
        shuffledOptions: q.shuffledOptions,
        shuffledOptionOrder: q.shuffledOptionOrder || null,
        originalAnswerIndex: q.answer
      };
    }),
    essays: includeEssay
      ? state.currentEssays.map(e => ({
        id: e.id,
        tag: e.tag,
        title: e.title,
        selfScore: Number((state.essayScores[e.id] ?? 0).toFixed(1))
      }))
      : []
  };
}

function syncSubmittedAttemptInHistory() {
  if (state.isReviewMode || !state.submitted || !state.lastSubmittedAttemptId) return;
  const idx = state.history.findIndex(item => item.id === state.lastSubmittedAttemptId);
  if (idx < 0) return;
  const updated = buildAttemptRecord();
  updated.id = state.lastSubmittedAttemptId;
  updated.savedAt = state.history[idx].savedAt;
  state.history[idx] = updated;
  persistHistory();
  renderHistoryCounters();
  renderHistoryList();
}

function saveCurrentAttempt() {
  if (state.isReviewMode) {
    showToast('Đang xem lại đề đã lưu; không cần lưu trùng vào lịch sử.', 'info');
    return;
  }
  if (state.mode !== 'exam' && !state.isRetryMode && !state.submitted) {
    showToast('Chuyển sang chế độ Thi thử (hoặc nộp bài) để lưu lịch sử.', 'warn');
    return;
  }

  if (state.submitted && state.lastSubmittedAttemptId) {
    const idx = state.history.findIndex(item => item.id === state.lastSubmittedAttemptId);
    if (idx >= 0) {
      const updated = buildAttemptRecord();
      updated.id = state.lastSubmittedAttemptId;
      updated.savedAt = state.history[idx].savedAt;
      state.history[idx] = updated;
      persistHistory();
      renderHistoryCounters();
      renderHistoryList();
      showToast(`Đã cập nhật lịch sử: ${updated.summary.totalScore.toFixed(1)} / ${updated.summary.maxTotalScore.toFixed(1)}đ.`);
      return;
    }
  }

  const record = buildAttemptRecord();
  state.history.unshift(record);
  if (state.history.length > MAX_HISTORY_ITEMS) {
    state.history = state.history.slice(0, MAX_HISTORY_ITEMS);
  }
  if (state.submitted) state.lastSubmittedAttemptId = record.id;
  persistHistory();
  renderHistoryCounters();
  renderHistoryList();

  const statusNote = record.status === 'completed' ? 'đã nộp' : 'bản nháp';
  showToast(`Đã lưu lịch sử (${statusNote}): ${record.summary.totalScore.toFixed(1)} / ${record.summary.maxTotalScore.toFixed(1)}đ.`);
}

function downloadJsonFile(payload, filename) {
  try {
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    return true;
  } catch (e) {
    showToast('Không thể xuất file JSON trên trình duyệt này.', 'error');
    return false;
  }
}

function getDateStamp() {
  const d = new Date();
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

function exportAllHistoryJson() {
  if (state.history.length === 0) {
    showToast('Chưa có lịch sử đã lưu. Bấm Lưu lịch sử trước khi xuất JSON.', 'warn');
    return;
  }
  const payload = {
    course: 'UET.MAT1052 - Xác suất thống kê',
    exportedAt: new Date().toISOString(),
    totalAttempts: state.history.length,
    attempts: state.history
  };
  if (downloadJsonFile(payload, `mat1052_lich_su_thi_${getDateStamp()}.json`)) {
    showToast(`Đã xuất ${state.history.length} lần làm bài ra file JSON.`);
  }
}

function exportSingleAttemptJson(attemptId) {
  const attempt = state.history.find(item => item.id === attemptId);
  if (!attempt) return;
  const payload = {
    course: 'UET.MAT1052 - Xác suất thống kê',
    exportedAt: new Date().toISOString(),
    attempt
  };
  if (downloadJsonFile(payload, `mat1052_${attempt.id}.json`)) {
    showToast('Đã xuất 1 lần làm bài ra file JSON.');
  }
}

function deleteAttempt(attemptId) {
  if (state.reviewingAttemptId === attemptId) state.reviewingAttemptId = null;
  if (state.lastSubmittedAttemptId === attemptId) state.lastSubmittedAttemptId = null;
  state.history = state.history.filter(item => item.id !== attemptId);
  persistHistory();
  renderHistoryCounters();
  renderHistoryList();
  showToast('Đã xóa bản ghi lịch sử.');
}

function clearAllHistory() {
  const clearBtn = document.getElementById('btn-history-clear-all');
  if (state.history.length === 0) {
    showToast('Lịch sử đang trống.', 'info');
    return;
  }
  if (!state.clearConfirmArmed) {
    state.clearConfirmArmed = true;
    if (clearBtn) clearBtn.textContent = 'Bấm lại để xác nhận xóa';
    setTimeout(() => {
      state.clearConfirmArmed = false;
      if (clearBtn) clearBtn.textContent = 'Xóa tất cả';
    }, 4000);
    return;
  }
  state.clearConfirmArmed = false;
  if (clearBtn) clearBtn.textContent = 'Xóa tất cả';
  state.reviewingAttemptId = null;
  state.lastSubmittedAttemptId = null;
  state.history = [];
  persistHistory();
  renderHistoryCounters();
  renderHistoryList();
  showToast('Đã xóa toàn bộ lịch sử làm bài.');
}

function openHistoryDialog() {
  state.clearConfirmArmed = false;
  const clearBtn = document.getElementById('btn-history-clear-all');
  if (clearBtn) clearBtn.textContent = 'Xóa tất cả';
  renderHistoryList();
  const dialog = document.getElementById('history-dialog');
  if (dialog && typeof dialog.showModal === 'function') dialog.showModal();
}

function closeHistoryDialog() {
  const dialog = document.getElementById('history-dialog');
  if (dialog && dialog.open && typeof dialog.close === 'function') dialog.close();
}

function renderHistoryCounters() {
  const count = state.history.length;
  const btnLabel = document.getElementById('history-btn-label');
  const sideCount = document.getElementById('sidebar-history-count');
  if (btnLabel) btnLabel.textContent = `Lịch sử (${count})`;
  if (sideCount) sideCount.textContent = `${count} lần`;
}

function renderHistoryList() {
  const container = document.getElementById('history-list');
  if (!container) return;
  container.innerHTML = '';

  if (state.history.length === 0) {
    const empty = document.createElement('div');
    empty.className = 'history-empty';
    empty.textContent = 'Chưa có lần làm bài nào được lưu. Làm bài ở chế độ Thi thử rồi bấm "Lưu lịch sử".';
    container.appendChild(empty);
    return;
  }

  state.history.forEach(attempt => {
    const wrongCount = attempt.mcqs.filter(m => !m.isCorrect).length;
    const item = document.createElement('article');
    item.className = 'history-item';

    const modeBadgeCls = attempt.mode === 'retry_wrong'
      ? 'history-mode-badge is-retry'
      : 'history-mode-badge';
    const modeLabel = attempt.mode === 'retry_wrong' ? 'Làm lại câu sai' : 'Thi thử';
    const draftBadge = attempt.status === 'in_progress'
      ? '<span class="history-mode-badge is-draft">Bản nháp</span>'
      : '';

    const s = attempt.summary;
    const essayMeta = s.essayMaxScore > 0
      ? `<span>Tự luận: ${s.essayScore.toFixed(1)}/${s.essayMaxScore.toFixed(1)}</span>`
      : '';

    item.innerHTML = `
      <div class="history-item-top">
        <div class="history-item-title">
          <span class="${modeBadgeCls}">${modeLabel}</span>
          ${draftBadge}
          <span>${formatDateTime(attempt.savedAt)}</span>
        </div>
        <div class="history-score">${s.totalScore.toFixed(1)} / ${s.maxTotalScore.toFixed(1)}đ</div>
      </div>
      <div class="history-meta">
        <span>Đúng: ${s.mcqCorrect}/${s.mcqTotal}</span>
        <span>Sai: ${s.mcqWrong}</span>
        <span>Chưa làm: ${s.mcqUnanswered}</span>
        ${essayMeta}
        <span>Thời gian: ${formatDurationLabel(attempt.durationSeconds || 0)}</span>
      </div>
    `;

    const actions = document.createElement('div');
    actions.className = 'history-actions';

    const reviewBtn = document.createElement('button');
    reviewBtn.type = 'button';
    reviewBtn.className = 'btn-primary';
    reviewBtn.textContent = 'Xem lại đề';
    reviewBtn.addEventListener('click', () => openReviewAttempt(attempt.id));
    actions.appendChild(reviewBtn);

    const retryBtn = document.createElement('button');
    retryBtn.type = 'button';
    retryBtn.className = 'btn-accent';
    retryBtn.disabled = wrongCount === 0;
    retryBtn.textContent = wrongCount > 0 ? `Làm lại câu sai (${wrongCount})` : 'Đúng hết';
    retryBtn.addEventListener('click', () => startRetryFromHistory(attempt.id));
    actions.appendChild(retryBtn);

    const exportBtn = document.createElement('button');
    exportBtn.type = 'button';
    exportBtn.className = 'btn-secondary';
    exportBtn.textContent = 'Xuất JSON';
    exportBtn.addEventListener('click', () => exportSingleAttemptJson(attempt.id));
    actions.appendChild(exportBtn);

    const delBtn = document.createElement('button');
    delBtn.type = 'button';
    delBtn.className = 'btn-danger-outline';
    delBtn.textContent = 'Xóa';
    delBtn.addEventListener('click', () => deleteAttempt(attempt.id));
    actions.appendChild(delBtn);

    item.appendChild(actions);
    container.appendChild(item);
  });
}

// =========================================================================
// 5. CHẤM ĐIỂM VÀ HIỂN THỊ KẾT QUẢ
// =========================================================================
function updateScoreBanner() {
  const stats = getMcqStats();
  const essayScore = getEssayScoreSum();
  const includeEssay = !state.isRetryMode;
  const total = includeEssay ? stats.score + essayScore : stats.score;
  const maxTotal = includeEssay ? stats.maxScore + 4.0 : stats.maxScore;

  const headingEl = document.getElementById('score-heading');
  if (headingEl) {
    headingEl.textContent = state.isReviewMode ? 'Xem lại kết quả đã lưu' : 'Kết quả chấm điểm';
  }
  const saveBannerBtn = document.getElementById('btn-banner-save');
  if (saveBannerBtn) saveBannerBtn.classList.toggle('hidden', state.isReviewMode);

  document.getElementById('score-mcq').textContent = `${stats.score.toFixed(1)} / ${stats.maxScore.toFixed(1)}`;
  document.getElementById('score-essay').textContent = `${essayScore.toFixed(1)} / 4.0`;
  document.getElementById('score-total').textContent = `${total.toFixed(1)} / ${maxTotal.toFixed(1)}`;

  const essayBox = document.getElementById('score-essay-box');
  if (essayBox) essayBox.classList.toggle('hidden', !includeEssay);

  const wrongTotal = stats.wrong + stats.unanswered;
  const retryBtn = document.getElementById('btn-banner-retry-wrong');
  const retryLabel = document.getElementById('btn-banner-retry-label');
  if (retryBtn) retryBtn.disabled = wrongTotal === 0;
  if (retryLabel) retryLabel.textContent = wrongTotal > 0 ? `Làm lại câu sai (${wrongTotal})` : 'Không có câu sai';

  const detailEl = document.getElementById('score-detail-text');
  if (includeEssay) {
    detailEl.textContent = `Trắc nghiệm đúng ${stats.correct}/${stats.total} câu (${stats.score.toFixed(1)}đ). Sai ${stats.wrong}, chưa làm ${stats.unanswered}. Chuyển sang Phần II để xem đáp án và tự chấm.`;
  } else {
    detailEl.textContent = `Hoàn thành lượt làm lại: đúng ${stats.correct}/${stats.total} câu (${stats.score.toFixed(1)}/${stats.maxScore.toFixed(1)}đ). Sai ${stats.wrong}, chưa làm ${stats.unanswered}.`;
  }
}

function submitExam() {
  if (state.isReviewMode) return;
  if (state.timerRunning) {
    clearInterval(state.timerInterval);
    state.timerRunning = false;
    updateTimerUI();
  }
  state.submitted = true;
  state.reviewFilter = 'all';

  const record = buildAttemptRecord();
  state.history.unshift(record);
  if (state.history.length > MAX_HISTORY_ITEMS) {
    state.history = state.history.slice(0, MAX_HISTORY_ITEMS);
  }
  state.lastSubmittedAttemptId = record.id;
  persistHistory();

  updateScoreBanner();
  const banner = document.getElementById('score-banner');
  banner.classList.remove('hidden');
  renderAll();
  window.scrollTo({ top: 0, behavior: getScrollBehavior() });
  if (typeof banner.focus === 'function') {
    banner.focus({ preventScroll: true });
  }
  showToast(`Đã nộp bài và tự động lưu vào Lịch sử (${record.summary.totalScore.toFixed(1)} / ${record.summary.maxTotalScore.toFixed(1)}đ).`);
}

// =========================================================================
// 6. HIỂN THỊ GIAO DIỆN
// =========================================================================
function renderMetaBanners() {
  const retryBanner = document.getElementById('retry-banner');
  const retryTitle = document.getElementById('retry-banner-title');
  const retryDetail = document.getElementById('retry-banner-detail');
  const openHistoryBtn = document.getElementById('btn-banner-open-history');
  if (retryBanner) {
    retryBanner.classList.toggle('hidden', !state.isRetryMode && !state.isReviewMode);
    retryBanner.classList.toggle('is-review', state.isReviewMode);
  }
  if (retryTitle) {
    retryTitle.textContent = state.isReviewMode ? 'Chế độ xem lại đề đã làm' : 'Chế độ làm lại câu sai';
  }
  if (retryDetail && (state.isRetryMode || state.isReviewMode)) {
    retryDetail.textContent = state.isReviewMode ? state.reviewLabel : state.retryLabel;
  }
  if (openHistoryBtn) {
    openHistoryBtn.classList.toggle('hidden', !state.isReviewMode);
  }

  const submitBtn = document.getElementById('btn-submit');
  if (submitBtn) submitBtn.disabled = state.isReviewMode;
  const timerToggle = document.getElementById('btn-timer-toggle');
  const timerReset = document.getElementById('btn-timer-reset');
  if (timerToggle) timerToggle.disabled = state.isReviewMode;
  if (timerReset) timerReset.disabled = state.isReviewMode;
  const sideSaveBtn = document.getElementById('btn-save-history');
  if (sideSaveBtn) sideSaveBtn.disabled = state.isReviewMode;

  const tabMeta = document.getElementById('tab-mcq-meta');
  if (tabMeta) {
    const count = state.currentMcqs.length;
    const maxPts = (count * 0.2).toFixed(1).replace('.', ',');
    tabMeta.textContent = `${count} câu, ${maxPts}đ`;
  }

  const hint = document.getElementById('sidebar-mode-hint');
  if (hint) {
    if (state.isReviewMode) {
      hint.textContent = 'Đang xem lại đề đã lưu (chỉ đọc). Có thể lọc câu sai/chưa làm/đúng hoặc mở Phần II xem bài giải.';
    } else if (state.submitted) {
      hint.textContent = 'Đã nộp bài và lưu vào Lịch sử. Lời giải chi tiết đã mở ở tất cả các câu.';
    } else if (state.mode === 'practice') {
      hint.textContent = 'Chế độ Ôn tập: bấm "Xem giải thích chi tiết" ở từng câu bất kỳ lúc nào.';
    } else {
      hint.textContent = 'Đang ở chế độ Thi thử. Chuyển sang Ôn tập để xem giải thích từng câu trước khi nộp bài.';
    }
  }

  const wrongCount = getWrongOrUnansweredMcqs().length;
  const sideRetryBtn = document.getElementById('btn-retry-wrong');
  if (sideRetryBtn) {
    sideRetryBtn.textContent = state.submitted && wrongCount > 0
      ? `Làm lại câu sai (${wrongCount})`
      : 'Làm lại câu sai';
    sideRetryBtn.disabled = state.submitted && wrongCount === 0;
  }

  const bankSummary = document.getElementById('sidebar-bank-summary');
  if (bankSummary) {
    if (state.isRetryMode) {
      bankSummary.textContent = `Lượt làm lại ${state.currentMcqs.length} câu từ ngân hàng ${MCQ_BANK.length} MCQ.`;
    } else {
      const counts = { w1_4: 0, w5_8: 0, w9_12: 0, w13_15: 0 };
      state.currentMcqs.forEach(q => {
        const key = q.weekBlock || getMcqWeekBlock(q);
        counts[key] = (counts[key] || 0) + 1;
      });
      const breakdown = EXAM_QUOTAS.map(q => `${q.label}: ${counts[q.key] || 0}`).join(' · ');
      const latexTotal = typeof LATEX_EXPLANATIONS !== 'undefined' ? Object.keys(LATEX_EXPLANATIONS).length : 0;
      bankSummary.textContent = `Cơ cấu đề: ${breakdown}. Ngân hàng: ${MCQ_BANK.length} MCQ, ${ESSAY_BANK.length} tự luận, ${latexTotal} lời giải LaTeX.`;
    }
  }
}

function renderProgress() {
  const total = state.currentMcqs.length || 30;
  const answered = Object.keys(state.userAnswers).length;
  const pct = Math.round((answered / total) * 100);

  document.getElementById('progress-text').textContent = `Đã làm trắc nghiệm: ${answered}/${total}`;
  const bar = document.getElementById('progress-bar-fill');
  if (bar && bar.style) bar.style.width = `${pct}%`;

  const sideEssay = document.getElementById('sidebar-essay-score');
  if (sideEssay) sideEssay.textContent = `${getEssayScoreSum().toFixed(1)} / 4.0`;
}

function renderMcqNavGrid() {
  const grid = document.getElementById('mcq-nav-grid');
  grid.innerHTML = '';

  state.currentMcqs.forEach((q, idx) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.textContent = formatQuestionNo(idx + 1);

    const chosen = state.userAnswers[q.id];
    const showResult = state.submitted || (state.mode === 'practice' && state.revealedMcqs.has(q.id));

    let cls = 'nav-dot';
    let statusText = 'chưa làm';
    if (showResult && chosen !== undefined) {
      if (chosen === q.correctIndex) {
        cls += ' is-correct';
        statusText = 'đúng';
      } else {
        cls += ' is-wrong';
        statusText = 'sai';
      }
    } else if (chosen !== undefined) {
      cls += ' is-answered';
      statusText = 'đã chọn';
    }

    btn.className = cls;
    btn.setAttribute('aria-label', `Câu ${idx + 1}, ${statusText}`);
    btn.addEventListener('click', () => {
      if (state.activeTab !== 'mcq') switchTab('mcq');
      if (state.submitted && state.reviewFilter !== 'all' && !matchesReviewFilter(q)) {
        state.reviewFilter = 'all';
        renderReviewFilterBar();
        renderMcqList();
      }
      const el = document.getElementById(`card-${q.id}`);
      if (el) el.scrollIntoView({ behavior: getScrollBehavior(), block: 'start' });
    });
    grid.appendChild(btn);
  });
}

function buildMcqCard(q, idx) {
  const chosen = state.userAnswers[q.id];
  const isRevealed = state.revealedMcqs.has(q.id);
  const showFeedback = state.submitted || (state.mode === 'practice' && isRevealed);
  const expId = `exp-${q.id}`;

  const card = document.createElement('article');
  card.id = `card-${q.id}`;
  let cardCls = 'q-card';
  if (showFeedback && chosen !== undefined) {
    cardCls += chosen === q.correctIndex ? ' is-correct' : ' is-wrong';
  } else if (chosen !== undefined) {
    cardCls += ' is-answered';
  }
  card.className = cardCls;

  // Tiêu đề câu hỏi
  const header = document.createElement('div');
  header.className = 'q-header';
  header.innerHTML = `
    <span class="q-num-group">
      <span class="q-num">Câu ${formatQuestionNo(idx + 1)}</span>
      <span class="q-points">0,2đ</span>
    </span>
    <span class="q-tag">${q.tag}</span>
  `;
  card.appendChild(header);

  // Nội dung câu hỏi (dùng dữ liệu đã hợp nhất từ 4 bank; rơi về HTML nếu offline)
  const useLatexQ = canUseLatexQuestions();
  const fallbackLatexQ = useLatexQ ? QUESTIONS_LATEX[q.id] : null;
  const qLatexText = q.latexQuestion || (fallbackLatexQ && fallbackLatexQ.question ? fallbackLatexQ.question : null);
  const qText = document.createElement('div');
  qText.className = 'q-body';
  qText.innerHTML = useLatexQ && qLatexText ? qLatexText : q.question;
  enhanceCodeBlocks(qText);
  renderMathInElementSafe(qText);
  card.appendChild(qText);

  // Danh sách phương án
  const optsWrap = document.createElement('div');
  optsWrap.className = 'options-list';
  optsWrap.setAttribute('role', 'group');
  optsWrap.setAttribute('aria-label', `Các phương án câu ${idx + 1}`);

  q.shuffledOptions.forEach((optText, optIdx) => {
    const origIdx = q.shuffledOptionOrder ? q.shuffledOptionOrder[optIdx] : optIdx;
    const hydratedOpt = q.shuffledLatexOptions ? q.shuffledLatexOptions[optIdx] : null;
    const fallbackOpt = fallbackLatexQ && fallbackLatexQ.options ? fallbackLatexQ.options[origIdx] : null;
    const displayOpt = useLatexQ && (hydratedOpt || fallbackOpt)
      ? (hydratedOpt || fallbackOpt)
      : optText;
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.disabled = state.submitted;
    btn.setAttribute('data-opt-index', String(optIdx));
    btn.setAttribute('aria-pressed', String(optIdx === chosen));

    let optCls = 'opt-btn';
    let badgeHtml = '';

    if (showFeedback) {
      if (optIdx === q.correctIndex) {
        optCls += ' is-correct';
        badgeHtml = '<span class="opt-badge is-correct">Đúng</span>';
      } else if (optIdx === chosen && chosen !== q.correctIndex) {
        optCls += ' is-wrong';
        badgeHtml = '<span class="opt-badge is-wrong">Đã chọn</span>';
      } else {
        optCls += ' is-muted';
      }
    } else if (optIdx === chosen) {
      optCls += ' is-selected';
      badgeHtml = '<span class="opt-badge is-selected">Đã chọn</span>';
    }

    btn.className = optCls;
    btn.innerHTML = `
      <span class="opt-main">
        <span class="opt-key" aria-hidden="true">${letters[optIdx]}</span>
        <span class="opt-text">${displayOpt}</span>
      </span>
      ${badgeHtml}
    `;
    btn.addEventListener('click', () => {
      if (state.submitted) return;
      state.userAnswers[q.id] = optIdx;
      if (state.mode === 'practice') {
        state.revealedMcqs.add(q.id);
      }
      renderProgress();
      renderMcqNavGrid();
      const updated = updateMcqCard(q, idx);
      focusButton(updated, `button[data-opt-index="${optIdx}"]`);
    });
    optsWrap.appendChild(btn);
  });
  renderMathInElementSafe(optsWrap);
  card.appendChild(optsWrap);

  // Nút xem giải thích nổi bật ở chế độ Ôn tập
  if (state.mode === 'practice' && !state.submitted) {
    const actionRow = document.createElement('div');
    actionRow.className = 'card-action-row no-print';
    const revealBtn = document.createElement('button');
    revealBtn.type = 'button';
    revealBtn.setAttribute('data-action', 'toggle-exp');
    revealBtn.setAttribute('aria-expanded', String(isRevealed));
    revealBtn.setAttribute('aria-controls', expId);
    revealBtn.className = 'btn-solution-toggle';
    revealBtn.innerHTML = `${BOOK_ICON_SVG}<span>${isRevealed ? 'Ẩn giải thích chi tiết' : 'Xem giải thích chi tiết'}</span>`;
    revealBtn.addEventListener('click', () => {
      if (state.revealedMcqs.has(q.id)) state.revealedMcqs.delete(q.id);
      else state.revealedMcqs.add(q.id);
      renderMcqNavGrid();
      const updated = updateMcqCard(q, idx);
      focusButton(updated, 'button[data-action="toggle-exp"]');
    });
    actionRow.appendChild(revealBtn);
    card.appendChild(actionRow);
  }

  // Khung giải thích chi tiết cỡ lớn (KaTeX khi online, HTML fallback khi offline)
  if (showFeedback) {
    const expBox = document.createElement('div');
    expBox.id = expId;
    const isCorrect = chosen === q.correctIndex;
    let expCls = 'feedback-box';
    if (chosen !== undefined) expCls += isCorrect ? ' is-correct' : ' is-wrong';
    expBox.className = expCls;

    const statusLabel = chosen === undefined
      ? `Chưa chọn, đáp án đúng: ${letters[q.correctIndex]}`
      : isCorrect
        ? `Chính xác, đáp án ${letters[q.correctIndex]}`
        : `Chưa đúng, đáp án đúng là ${letters[q.correctIndex]}`;
    const bodyHtml = buildSolutionMarkup(q.id, q.explanation, q.latexExplanation);
    expBox.innerHTML = `<div class="feedback-title">${statusLabel}</div>${bodyHtml}`;
    enhanceCodeBlocks(expBox);
    renderMathInElementSafe(expBox);
    card.appendChild(expBox);
  }

  applyHighlightsToCard(card, q.id);
  return card;
}

function updateMcqCard(q, idx) {
  const existing = document.getElementById(`card-${q.id}`);
  const next = buildMcqCard(q, idx);
  if (existing && typeof existing.replaceWith === 'function') {
    existing.replaceWith(next);
    return next;
  }
  renderMcqList();
  return document.getElementById(`card-${q.id}`);
}

function matchesReviewFilter(q) {
  if (!state.submitted || state.reviewFilter === 'all') return true;
  const chosen = state.userAnswers[q.id];
  if (state.reviewFilter === 'unanswered') return chosen === undefined;
  if (state.reviewFilter === 'correct') return chosen === q.correctIndex;
  if (state.reviewFilter === 'wrong') return chosen !== undefined && chosen !== q.correctIndex;
  return true;
}

function renderReviewFilterBar() {
  const bar = document.getElementById('mcq-review-filter');
  if (!bar) return;
  bar.classList.toggle('hidden', !state.submitted);
  if (!state.submitted) {
    bar.innerHTML = '';
    return;
  }

  const stats = getMcqStats();
  const defs = [
    { key: 'all', label: `Tất cả (${stats.total})`, cls: '' },
    { key: 'wrong', label: `Sai (${stats.wrong})`, cls: 'is-wrong' },
    { key: 'unanswered', label: `Chưa làm (${stats.unanswered})`, cls: '' },
    { key: 'correct', label: `Đúng (${stats.correct})`, cls: 'is-correct' }
  ];

  bar.innerHTML = '';
  defs.forEach(def => {
    const btn = document.createElement('button');
    btn.type = 'button';
    const active = state.reviewFilter === def.key;
    btn.className = ['filter-pill', def.cls, active ? 'is-active' : ''].filter(Boolean).join(' ');
    btn.setAttribute('data-filter', def.key);
    btn.setAttribute('aria-pressed', String(active));
    btn.textContent = def.label;
    btn.addEventListener('click', () => {
      state.reviewFilter = def.key;
      renderReviewFilterBar();
      renderMcqList();
    });
    bar.appendChild(btn);
  });
}

function renderMcqList() {
  const container = document.getElementById('mcq-list');
  container.innerHTML = '';
  let shown = 0;
  state.currentMcqs.forEach((q, idx) => {
    if (!matchesReviewFilter(q)) return;
    shown++;
    container.appendChild(buildMcqCard(q, idx));
  });
  if (shown === 0 && state.submitted && state.currentMcqs.length > 0) {
    const empty = document.createElement('div');
    empty.className = 'review-empty';
    empty.textContent = 'Không có câu trắc nghiệm nào thuộc bộ lọc này.';
    container.appendChild(empty);
  }
}

function buildEssayCard(item, idx) {
  const isRevealed = state.submitted || state.revealedEssays.has(item.id);
  const currentScore = state.essayScores[item.id] ?? 0;
  const solId = `sol-${item.id}`;

  const card = document.createElement('article');
  card.id = `card-${item.id}`;
  card.className = currentScore > 0 ? 'q-card is-answered' : 'q-card';

  const useLatexE = canUseLatexQuestions();
  const fallbackLatexE = useLatexE ? QUESTIONS_LATEX[item.id] : null;
  const eLatexTitle = item.latexTitle || (fallbackLatexE && fallbackLatexE.title ? fallbackLatexE.title : null);
  const eLatexPrompt = item.latexPrompt || (fallbackLatexE && fallbackLatexE.prompt ? fallbackLatexE.prompt : null);
  const displayTitle = useLatexE && eLatexTitle ? eLatexTitle : item.title;
  const displayPrompt = useLatexE && eLatexPrompt ? eLatexPrompt : item.prompt;

  card.innerHTML = `
    <div class="q-header">
      <span class="q-num-group">
        <span class="q-num">Tự luận ${formatQuestionNo(idx + 1)}</span>
        <span class="q-points">0,8đ</span>
      </span>
      <span class="q-tag">${item.tag}</span>
    </div>
    <h3 class="essay-title">${displayTitle}</h3>
    <div class="q-body">${displayPrompt}</div>
  `;
  enhanceCodeBlocks(card);
  renderMathInElementSafe(card);

  // Hàng nút ẩn hiện lời giải và tự chấm điểm
  const ctrlRow = document.createElement('div');
  ctrlRow.className = 'essay-ctrl-row no-print';

  const btnToggle = document.createElement('button');
  btnToggle.type = 'button';
  btnToggle.setAttribute('data-action', 'toggle-sol');
  btnToggle.setAttribute('aria-expanded', String(isRevealed));
  btnToggle.setAttribute('aria-controls', solId);
  btnToggle.className = 'btn-solution-toggle';
  btnToggle.innerHTML = `${BOOK_ICON_SVG}<span>${isRevealed ? 'Ẩn lời giải chi tiết' : 'Xem lời giải chi tiết'}</span>`;
  btnToggle.addEventListener('click', () => {
    if (state.revealedEssays.has(item.id)) state.revealedEssays.delete(item.id);
    else state.revealedEssays.add(item.id);
    const updated = updateEssayCard(item, idx);
    focusButton(updated, 'button[data-action="toggle-sol"]');
  });
  ctrlRow.appendChild(btnToggle);

  const gradeWrap = document.createElement('div');
  gradeWrap.className = 'grade-group';
  gradeWrap.setAttribute('role', 'group');
  gradeWrap.setAttribute('aria-label', `Tự chấm điểm câu tự luận ${idx + 1}`);
  gradeWrap.innerHTML = '<span class="grade-label">Tự chấm:</span>';
  scoreSteps.forEach(val => {
    const valStr = val.toFixed(1);
    const sBtn = document.createElement('button');
    sBtn.type = 'button';
    sBtn.textContent = valStr;
    sBtn.setAttribute('data-score-val', valStr);
    sBtn.setAttribute('aria-pressed', String(currentScore === val));
    sBtn.setAttribute('aria-label', `Tự chấm ${valStr} điểm`);
    sBtn.className = currentScore === val ? 'grade-btn is-active' : 'grade-btn';
    sBtn.disabled = state.isReviewMode;
    sBtn.addEventListener('click', () => {
      if (state.isReviewMode) return;
      state.essayScores[item.id] = val;
      if (state.submitted) {
        updateScoreBanner();
        syncSubmittedAttemptInHistory();
      }
      renderProgress();
      const updated = updateEssayCard(item, idx);
      focusButton(updated, `button[data-score-val="${valStr}"]`);
    });
    gradeWrap.appendChild(sBtn);
  });
  ctrlRow.appendChild(gradeWrap);
  card.appendChild(ctrlRow);

  // Khung lời giải chi tiết cỡ lớn (KaTeX khi online, HTML fallback khi offline)
  if (isRevealed) {
    const solBox = document.createElement('div');
    solBox.id = solId;
    solBox.className = 'solution-box';
    const bodyHtml = buildSolutionMarkup(item.id, item.solution, item.latexSolution);
    solBox.innerHTML = `<div class="solution-title">Lời giải chi tiết và barem điểm</div>${bodyHtml}`;
    enhanceCodeBlocks(solBox);
    renderMathInElementSafe(solBox);
    card.appendChild(solBox);
  }

  applyHighlightsToCard(card, item.id);
  return card;
}

function updateEssayCard(item, idx) {
  const existing = document.getElementById(`card-${item.id}`);
  const next = buildEssayCard(item, idx);
  if (existing && typeof existing.replaceWith === 'function') {
    existing.replaceWith(next);
    return next;
  }
  renderEssayList();
  return document.getElementById(`card-${item.id}`);
}

function renderEssayList() {
  const container = document.getElementById('essay-list');
  container.innerHTML = '';
  state.currentEssays.forEach((item, idx) => {
    container.appendChild(buildEssayCard(item, idx));
  });
}

function renderModeButtons() {
  const btnExam = document.getElementById('btn-mode-exam');
  const btnPrac = document.getElementById('btn-mode-practice');
  const isExam = state.mode === 'exam';

  btnExam.setAttribute('aria-pressed', String(isExam));
  btnPrac.setAttribute('aria-pressed', String(!isExam));
  btnExam.className = isExam ? 'seg-btn is-active' : 'seg-btn';
  btnPrac.className = isExam ? 'seg-btn' : 'seg-btn is-active';
}

function renderTabs() {
  const tabMcq = document.getElementById('tab-mcq');
  const tabEssay = document.getElementById('tab-essay');
  const secMcq = document.getElementById('section-mcq');
  const secEssay = document.getElementById('section-essay');
  const isMcq = state.activeTab === 'mcq';

  tabMcq.setAttribute('aria-selected', String(isMcq));
  tabEssay.setAttribute('aria-selected', String(!isMcq));
  tabMcq.setAttribute('tabindex', isMcq ? '0' : '-1');
  tabEssay.setAttribute('tabindex', isMcq ? '-1' : '0');

  tabMcq.className = isMcq ? 'tab-btn is-active' : 'tab-btn';
  tabEssay.className = isMcq ? 'tab-btn' : 'tab-btn is-active';
  secMcq.classList.toggle('hidden', !isMcq);
  secEssay.classList.toggle('hidden', isMcq);
}

function switchTab(nextTab, moveFocus = false) {
  state.activeTab = nextTab;
  renderTabs();
  if (moveFocus) {
    const target = document.getElementById(nextTab === 'mcq' ? 'tab-mcq' : 'tab-essay');
    if (target && typeof target.focus === 'function') target.focus();
  }
}

function renderAll() {
  renderModeButtons();
  renderTabs();
  renderMetaBanners();
  renderProgress();
  renderHistoryCounters();
  renderMcqNavGrid();
  renderReviewFilterBar();
  renderMcqList();
  renderEssayList();
  updateHighlightUI();
}

// =========================================================================
// 6b. HIGHLIGHT CHỮ BẰNG GIỮ CHUỘT TRÁI + KÉO (THI THỬ & ÔN TẬP)
// =========================================================================
let hlDragOrigin = null;
let suppressNextOptClick = false;

function getHighlightScopes(card) {
  if (!card || !card.querySelector) return [];
  const scopes = [];
  const titleEl = card.querySelector('.essay-title');
  if (titleEl) scopes.push({ key: 'title', el: titleEl });
  const bodyEl = card.querySelector('.q-body');
  if (bodyEl) scopes.push({ key: 'body', el: bodyEl });
  if (card.querySelectorAll) {
    card.querySelectorAll('.opt-btn').forEach(btn => {
      const idx = btn.getAttribute('data-opt-index');
      const txtEl = btn.querySelector('.opt-text');
      if (idx !== null && txtEl) scopes.push({ key: `opt-${idx}`, el: txtEl });
    });
  }
  const feedbackEl = card.querySelector('.feedback-box');
  if (feedbackEl) scopes.push({ key: 'feedback', el: feedbackEl });
  const solutionEl = card.querySelector('.solution-box');
  if (solutionEl) scopes.push({ key: 'solution', el: solutionEl });
  return scopes;
}

function isInsideKatexMathml(node) {
  let cur = node && node.nodeType === 1 ? node : node && node.parentElement;
  while (cur) {
    if (cur.classList && cur.classList.contains('katex-mathml')) return true;
    cur = cur.parentElement;
  }
  return false;
}

function collectHighlightTextNodes(root) {
  if (!root || typeof document.createTreeWalker !== 'function' || typeof NodeFilter === 'undefined') {
    return [];
  }
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
    acceptNode(node) {
      if (!node || !node.textContent || node.textContent.length === 0) return NodeFilter.FILTER_REJECT;
      if (isInsideKatexMathml(node)) return NodeFilter.FILTER_REJECT;
      return NodeFilter.FILTER_ACCEPT;
    }
  });
  const nodes = [];
  let cur = walker.nextNode();
  while (cur) {
    nodes.push(cur);
    cur = walker.nextNode();
  }
  return nodes;
}

function unwrapHighlightsInScope(scopeEl) {
  if (!scopeEl || !scopeEl.querySelectorAll) return;
  const marks = [...scopeEl.querySelectorAll('mark.user-hl')];
  if (marks.length === 0) return;
  marks.forEach(mark => {
    const parent = mark.parentNode;
    if (!parent) return;
    while (mark.firstChild) parent.insertBefore(mark.firstChild, mark);
    parent.removeChild(mark);
  });
  if (typeof scopeEl.normalize === 'function') scopeEl.normalize();
}

function buildDisjointSegments(entries, maxLen) {
  const valid = entries
    .map(e => ({ hlId: e.hlId, start: Math.max(0, e.start), end: Math.min(maxLen, e.end) }))
    .filter(e => e.start < e.end);
  if (valid.length === 0) return [];

  const pointsSet = new Set();
  valid.forEach(e => {
    pointsSet.add(e.start);
    pointsSet.add(e.end);
  });
  const points = [...pointsSet].sort((a, b) => a - b);
  const segments = [];
  for (let i = 0; i < points.length - 1; i++) {
    const a = points[i];
    const b = points[i + 1];
    let winner = null;
    for (let j = valid.length - 1; j >= 0; j--) {
      if (valid[j].start <= a && valid[j].end >= b) {
        winner = valid[j].hlId;
        break;
      }
    }
    if (!winner) continue;
    const prev = segments[segments.length - 1];
    if (prev && prev.hlId === winner && prev.end === a) {
      prev.end = b;
    } else {
      segments.push({ start: a, end: b, hlId: winner });
    }
  }
  return segments;
}

function renderScopeHighlights(scopeEl, entries, isOptionScope = false) {
  unwrapHighlightsInScope(scopeEl);
  if (!entries || entries.length === 0) return;

  const textNodes = collectHighlightTextNodes(scopeEl);
  if (textNodes.length === 0) return;
  const totalLen = textNodes.reduce((sum, n) => sum + n.textContent.length, 0);
  const segments = buildDisjointSegments(entries, totalLen);
  if (segments.length === 0) return;

  const wraps = [];
  let cursor = 0;
  textNodes.forEach(tn => {
    const len = tn.textContent.length;
    const nodeStart = cursor;
    const nodeEnd = cursor + len;
    segments.forEach(seg => {
      const s = Math.max(seg.start, nodeStart);
      const e = Math.min(seg.end, nodeEnd);
      if (s < e) {
        wraps.push({ tn, localStart: s - nodeStart, localEnd: e - nodeStart, hlId: seg.hlId });
      }
    });
    cursor = nodeEnd;
  });

  // Bọc từ cuối về đầu để giữ nguyên offset của các đoạn phía trước trong cùng text node
  for (let i = wraps.length - 1; i >= 0; i--) {
    const w = wraps[i];
    const parent = w.tn.parentNode;
    if (!parent) continue;
    if (w.localEnd < w.tn.textContent.length) {
      w.tn.splitText(w.localEnd);
    }
    const targetNode = w.localStart > 0 ? w.tn.splitText(w.localStart) : w.tn;
    const mark = document.createElement('mark');
    mark.className = 'user-hl';
    mark.setAttribute('data-hl-id', w.hlId);
    mark.setAttribute('title', isOptionScope ? 'Đúp chuột để bỏ highlight' : 'Bấm để bỏ highlight');
    parent.insertBefore(mark, targetNode);
    mark.appendChild(targetNode);
  }
}

function applyHighlightsToCard(card, cardKey) {
  const list = state.highlights[cardKey];
  if (!list || list.length === 0) return;
  const scopes = getHighlightScopes(card);
  scopes.forEach(sc => {
    const entries = list.filter(item => item.scope === sc.key);
    if (entries.length > 0) {
      renderScopeHighlights(sc.el, entries, sc.key.startsWith('opt-'));
    }
  });
}

function getHighlightCount() {
  const ids = new Set();
  Object.values(state.highlights).forEach(list => {
    list.forEach(item => ids.add(item.hlId));
  });
  return ids.size;
}

function updateHighlightUI() {
  if (document.body && document.body.classList) {
    document.body.classList.toggle('highlight-active', state.highlightEnabled);
  }
  const toggleBtn = document.getElementById('btn-highlight-toggle');
  if (toggleBtn) {
    toggleBtn.setAttribute('aria-pressed', String(state.highlightEnabled));
    toggleBtn.className = state.highlightEnabled ? 'btn-primary' : 'btn-secondary';
    toggleBtn.textContent = state.highlightEnabled ? 'Đang bật' : 'Đang tắt';
  }
  const count = getHighlightCount();
  const countEl = document.getElementById('sidebar-highlight-count');
  if (countEl) countEl.textContent = `${count} vùng`;
  const clearBtn = document.getElementById('btn-highlight-clear');
  if (clearBtn) clearBtn.disabled = count === 0;
}

function captureSelectionHighlight() {
  if (!state.highlightEnabled || typeof window.getSelection !== 'function') return false;
  const sel = window.getSelection();
  if (!sel || sel.rangeCount === 0 || sel.isCollapsed) return false;
  if (!sel.toString().trim()) return false;

  const range = sel.getRangeAt(0);
  const startEl = range.startContainer.nodeType === 1 ? range.startContainer : range.startContainer.parentElement;
  const endEl = range.endContainer.nodeType === 1 ? range.endContainer : range.endContainer.parentElement;
  const startCard = startEl && startEl.closest ? startEl.closest('.q-card') : null;
  const endCard = endEl && endEl.closest ? endEl.closest('.q-card') : null;
  if (!startCard || startCard !== endCard || !startCard.id.startsWith('card-')) return false;

  const cardKey = startCard.id.slice(5);
  const scopes = getHighlightScopes(startCard);
  const newEntries = [];
  const hlId = `hl_${state.nextHighlightSeq}`;

  scopes.forEach(sc => {
    const textNodes = collectHighlightTextNodes(sc.el);
    let cursor = 0;
    let minOff = Infinity;
    let maxOff = -1;
    textNodes.forEach(tn => {
      const len = tn.textContent.length;
      let cmpStart = 0;
      let cmpEnd = 0;
      try {
        cmpStart = range.comparePoint(tn, 0);
        cmpEnd = range.comparePoint(tn, len);
      } catch (e) {
        cursor += len;
        return;
      }
      if (cmpStart === 1 || cmpEnd === -1) {
        cursor += len;
        return;
      }
      const localStart = tn === range.startContainer ? range.startOffset : 0;
      const localEnd = tn === range.endContainer ? range.endOffset : len;
      if (localStart < localEnd) {
        minOff = Math.min(minOff, cursor + localStart);
        maxOff = Math.max(maxOff, cursor + localEnd);
      }
      cursor += len;
    });
    if (minOff < maxOff) {
      newEntries.push({ hlId, scope: sc.key, start: minOff, end: maxOff, el: sc.el, isOpt: sc.key.startsWith('opt-') });
    }
  });

  if (newEntries.length === 0) return false;

  state.nextHighlightSeq++;
  if (!state.highlights[cardKey]) state.highlights[cardKey] = [];
  newEntries.forEach(item => {
    state.highlights[cardKey].push({ hlId: item.hlId, scope: item.scope, start: item.start, end: item.end });
  });
  newEntries.forEach(item => {
    const entries = state.highlights[cardKey].filter(x => x.scope === item.scope);
    renderScopeHighlights(item.el, entries, item.isOpt);
  });

  if (typeof sel.removeAllRanges === 'function') sel.removeAllRanges();
  updateHighlightUI();
  return true;
}

function removeHighlightById(hlId) {
  if (!hlId) return;
  const touched = [];
  Object.keys(state.highlights).forEach(cardKey => {
    const list = state.highlights[cardKey];
    const hitScopes = new Set();
    const kept = [];
    list.forEach(item => {
      if (item.hlId === hlId) hitScopes.add(item.scope);
      else kept.push(item);
    });
    if (hitScopes.size > 0) {
      if (kept.length > 0) state.highlights[cardKey] = kept;
      else delete state.highlights[cardKey];
      touched.push({ cardKey, hitScopes });
    }
  });

  touched.forEach(({ cardKey, hitScopes }) => {
    const card = document.getElementById(`card-${cardKey}`);
    if (!card) return;
    const remaining = state.highlights[cardKey] || [];
    getHighlightScopes(card).forEach(sc => {
      if (hitScopes.has(sc.key)) {
        renderScopeHighlights(sc.el, remaining.filter(x => x.scope === sc.key), sc.key.startsWith('opt-'));
      }
    });
  });

  updateHighlightUI();
}

function clearAllHighlights() {
  if (getHighlightCount() === 0) return;
  state.highlights = {};
  ['section-mcq', 'section-essay'].forEach(secId => {
    const sec = document.getElementById(secId);
    if (sec) unwrapHighlightsInScope(sec);
  });
  updateHighlightUI();
  showToast('Đã xóa toàn bộ vùng highlight.');
}

function bindHighlightEvents() {
  ['section-mcq', 'section-essay'].forEach(secId => {
    const sec = document.getElementById(secId);
    if (!sec) return;

    sec.addEventListener('mousedown', (event) => {
      if (event.button !== 0) return;
      suppressNextOptClick = false;
      const target = event.target;
      hlDragOrigin = {
        x: event.clientX,
        y: event.clientY,
        inOpt: Boolean(target && target.closest && target.closest('.opt-btn'))
      };
    });

    sec.addEventListener('click', (event) => {
      if (suppressNextOptClick) {
        suppressNextOptClick = false;
        event.preventDefault();
        event.stopPropagation();
        return;
      }
      if (!state.highlightEnabled) return;
      const sel = typeof window.getSelection === 'function' ? window.getSelection() : null;
      if (sel && !sel.isCollapsed) return;
      const target = event.target;
      const mark = target && target.closest ? target.closest('mark.user-hl') : null;
      if (!mark) return;
      if (mark.closest('.opt-btn')) return;
      removeHighlightById(mark.getAttribute('data-hl-id'));
    }, true);

    sec.addEventListener('dblclick', (event) => {
      if (!state.highlightEnabled) return;
      const target = event.target;
      const mark = target && target.closest ? target.closest('mark.user-hl') : null;
      if (!mark || !mark.closest('.opt-btn')) return;
      const sel = typeof window.getSelection === 'function' ? window.getSelection() : null;
      if (sel && typeof sel.removeAllRanges === 'function') sel.removeAllRanges();
      removeHighlightById(mark.getAttribute('data-hl-id'));
    });
  });

  if (typeof document.addEventListener === 'function') {
    document.addEventListener('mouseup', (event) => {
      if (event.button !== 0 || !hlDragOrigin) return;
      const origin = hlDragOrigin;
      hlDragOrigin = null;
      const moved = Math.hypot(event.clientX - origin.x, event.clientY - origin.y) > 4;
      const didHighlight = captureSelectionHighlight();
      if (didHighlight && (moved || origin.inOpt)) {
        suppressNextOptClick = true;
        setTimeout(() => { suppressNextOptClick = false; }, 0);
      }
    });
  }

  const toggleBtn = document.getElementById('btn-highlight-toggle');
  if (toggleBtn) {
    toggleBtn.addEventListener('click', () => {
      state.highlightEnabled = !state.highlightEnabled;
      updateHighlightUI();
    });
  }
  const clearBtn = document.getElementById('btn-highlight-clear');
  if (clearBtn) {
    clearBtn.addEventListener('click', clearAllHighlights);
  }
}

// =========================================================================
// 7. KHỞI TẠO SỰ KIỆN
// =========================================================================
window.addEventListener('DOMContentLoaded', () => {
  state.history = loadHistory();
  const lastExam = loadLastExamIds();
  state.lastExamMcqIds = lastExam.mcqIds;
  state.lastExamEssayIds = lastExam.essayIds;

  document.getElementById('btn-theme-toggle').addEventListener('click', toggleTheme);
  document.getElementById('btn-timer-toggle').addEventListener('click', toggleTimer);
  document.getElementById('btn-timer-reset').addEventListener('click', () => resetTimer());

  document.getElementById('btn-mode-exam').addEventListener('click', () => {
    state.mode = 'exam';
    renderAll();
  });
  document.getElementById('btn-mode-practice').addEventListener('click', () => {
    state.mode = 'practice';
    renderAll();
  });

  document.getElementById('btn-shuffle').addEventListener('click', generateNewExam);
  document.getElementById('btn-submit').addEventListener('click', submitExam);
  document.getElementById('btn-exit-retry').addEventListener('click', generateNewExam);
  document.getElementById('btn-banner-open-history').addEventListener('click', openHistoryDialog);

  // Lịch sử, xuất JSON và làm lại câu sai
  document.getElementById('btn-open-history').addEventListener('click', openHistoryDialog);
  document.getElementById('btn-save-history').addEventListener('click', saveCurrentAttempt);
  document.getElementById('btn-export-json').addEventListener('click', exportAllHistoryJson);
  document.getElementById('btn-retry-wrong').addEventListener('click', startRetryFromCurrent);

  document.getElementById('btn-banner-save').addEventListener('click', saveCurrentAttempt);
  document.getElementById('btn-banner-retry-wrong').addEventListener('click', startRetryFromCurrent);
  document.getElementById('btn-banner-export').addEventListener('click', () => {
    if (state.isReviewMode && state.reviewingAttemptId) {
      exportSingleAttemptJson(state.reviewingAttemptId);
      return;
    }
    exportAllHistoryJson();
  });

  document.getElementById('btn-history-export-all').addEventListener('click', exportAllHistoryJson);
  document.getElementById('btn-history-clear-all').addEventListener('click', clearAllHistory);
  document.getElementById('btn-history-close').addEventListener('click', closeHistoryDialog);

  const historyDialog = document.getElementById('history-dialog');
  if (historyDialog) {
    historyDialog.addEventListener('click', (event) => {
      if (event.target === historyDialog) closeHistoryDialog();
    });
  }

  const tabMcq = document.getElementById('tab-mcq');
  const tabEssay = document.getElementById('tab-essay');
  tabMcq.addEventListener('click', () => switchTab('mcq'));
  tabEssay.addEventListener('click', () => switchTab('essay'));

  const handleTabKey = (event) => {
    if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
      event.preventDefault();
      switchTab(state.activeTab === 'mcq' ? 'essay' : 'mcq', true);
    } else if (event.key === 'Home') {
      event.preventDefault();
      switchTab('mcq', true);
    } else if (event.key === 'End') {
      event.preventDefault();
      switchTab('essay', true);
    }
  };
  tabMcq.addEventListener('keydown', handleTabKey);
  tabEssay.addEventListener('keydown', handleTabKey);

  window.addEventListener('resize', syncHeaderOffset);
  bindHighlightEvents();
  updateThemeUI();
  updateTimerUI();
  updateHighlightUI();
  syncHeaderOffset();
  generateNewExam();
});
