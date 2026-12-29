// Ứng dụng Ôn tập & Luyện thi Cuối kì I – KHTN 9 (Trường TH & THCS Phước Hưng)

const STORAGE_KEYS = {
  CURRENT_USER: 'khtn9_current_student_v1',
  PROFILES: 'khtn9_student_profiles_v1',
  SOUND: 'khtn9_sound_enabled_v1'
};

const appState = {
  user: null, // { name, className, key }
  studentData: null, // { practiced: {}, wrongBank: [], examHistory: [], stats: {} }
  activeTab: 'knowledge',
  activeGroupFilter: 'all',
  searchQuery: '',
  activeLessonId: 'bai-1',
  practiceLessonId: 'bai-1',
  practiceMode: 'lesson', // 'lesson' | 'wrong'
  soundEnabled: true,
  activeExam: null // { exam, answers, flagged, secondsLeft, timerId, submitted, result }
};

// ==================== AUDIO & CONFETTI ====================
let audioCtx = null;
function playTone(type) {
  if (!appState.soundEnabled) return;
  try {
    if (!audioCtx) {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      audioCtx = new Ctx();
    }
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    const now = audioCtx.currentTime;
    if (type === 'ok') {
      osc.type = 'sine';
      osc.frequency.setValueAtTime(523.25, now);
      osc.frequency.exponentialRampToValueAtTime(783.99, now + 0.14);
      gain.gain.setValueAtTime(0.08, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.22);
      osc.start(now);
      osc.stop(now + 0.22);
    } else if (type === 'err') {
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(240, now);
      osc.frequency.exponentialRampToValueAtTime(170, now + 0.18);
      gain.gain.setValueAtTime(0.08, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.22);
      osc.start(now);
      osc.stop(now + 0.22);
    } else if (type === 'win') {
      [523.25, 659.25, 783.99, 1046.5].forEach((freq, i) => {
        const o = audioCtx.createOscillator();
        const g = audioCtx.createGain();
        o.connect(g);
        g.connect(audioCtx.destination);
        o.type = 'sine';
        o.frequency.setValueAtTime(freq, now + i * 0.09);
        g.gain.setValueAtTime(0.08, now + i * 0.09);
        g.gain.exponentialRampToValueAtTime(0.001, now + i * 0.09 + 0.28);
        o.start(now + i * 0.09);
        o.stop(now + i * 0.09 + 0.28);
      });
    }
  } catch (e) {
    // Ignore audio context restriction errors
  }
}

function launchConfetti() {
  const canvas = document.getElementById('confetti-canvas');
  if (!canvas) return;
  canvas.classList.remove('hidden');
  const ctx = canvas.getContext('2d');
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  const colors = ['#0f766e', '#0284c7', '#d97706', '#16a34a', '#dc2626', '#6366f1'];
  const pieces = Array.from({ length: 110 }, () => ({
    x: Math.random() * canvas.width,
    y: Math.random() * -canvas.height,
    r: 5 + Math.random() * 6,
    dx: -2 + Math.random() * 4,
    dy: 3 + Math.random() * 5,
    color: colors[Math.floor(Math.random() * colors.length)]
  }));
  let frame = 0;
  function tick() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    pieces.forEach(p => {
      p.x += p.dx;
      p.y += p.dy;
      ctx.fillStyle = p.color;
      ctx.fillRect(p.x, p.y, p.r, p.r * 0.65);
    });
    frame++;
    if (frame < 130) requestAnimationFrame(tick);
    else canvas.classList.add('hidden');
  }
  tick();
}

// ==================== HELPERS ====================
function normalizeStudentName(raw) {
  return raw
    .trim()
    .replace(/\s+/g, ' ')
    .split(' ')
    .filter(Boolean)
    .map(w => w.charAt(0).toLocaleUpperCase('vi-VN') + w.slice(1).toLocaleLowerCase('vi-VN'))
    .join(' ');
}

function normalizeShortAnswer(str) {
  return String(str || '')
    .trim()
    .toLowerCase()
    .replace(/,/g, '.')
    .replace(/\s+/g, ' ');
}

function isShortAnswerCorrect(userVal, acceptedList) {
  const normUser = normalizeShortAnswer(userVal);
  if (!normUser) return false;
  const compactUser = normUser.replace(/\s+/g, '');
  return acceptedList.some(acc => {
    const normAcc = normalizeShortAnswer(acc);
    return normUser === normAcc || compactUser === normAcc.replace(/\s+/g, '');
  });
}

function getStudentStorageKey(name, className) {
  return `khtn9_data_${name.toLowerCase()}_${className.toLowerCase()}`;
}

function loadStudentData(key) {
  const raw = localStorage.getItem(key);
  if (raw) {
    try {
      return JSON.parse(raw);
    } catch (e) {}
  }
  return {
    practiced: {}, // { questionId: { correct: bool, lessonId, topicId, group, level } }
    wrongBank: [], // [questionId]
    examHistory: [] // [{ examId, title, date, mcScore, tfScore, shortScore, essayScore, totalScore, timeUsedSec }]
  };
}

function saveStudentData() {
  if (!appState.user || !appState.studentData) return;
  localStorage.setItem(appState.user.key, JSON.stringify(appState.studentData));
  updateWrongBadge();
}

function updateWrongBadge() {
  const badge = document.getElementById('wrong-count-badge');
  if (badge && appState.studentData) {
    badge.textContent = appState.studentData.wrongBank.length;
  }
}

// ==================== LOGIN & SESSION ====================
function initLogin() {
  const loginForm = document.getElementById('login-form');
  const nameInput = document.getElementById('student-name');
  const classInput = document.getElementById('student-class');
  const nameErr = document.getElementById('name-error');
  const classErr = document.getElementById('class-error');

  document.querySelectorAll('.chip-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.chip-btn').forEach(b => b.classList.remove('selected'));
      btn.classList.add('selected');
      classInput.value = btn.dataset.class;
      classErr.textContent = '';
    });
  });

  renderSavedProfiles();

  loginForm.addEventListener('submit', e => {
    e.preventDefault();
    const rawName = normalizeStudentName(nameInput.value);
    const rawClass = classInput.value.trim().toUpperCase();
    let valid = true;

    if (rawName.split(' ').length < 2 || rawName.length < 4) {
      nameErr.textContent = 'Vui lòng nhập đầy đủ Họ và tên (tối thiểu 2 từ).';
      valid = false;
    } else {
      nameErr.textContent = '';
    }

    if (!rawClass) {
      classErr.textContent = 'Vui lòng chọn hoặc nhập tên lớp (ví dụ: 9A1).';
      valid = false;
    } else {
      classErr.textContent = '';
    }

    if (!valid) return;
    nameInput.value = rawName;
    signInStudent(rawName, rawClass);
  });

  // Kiểm tra phiên đã lưu
  const savedUser = localStorage.getItem(STORAGE_KEYS.CURRENT_USER);
  if (savedUser) {
    try {
      const parsed = JSON.parse(savedUser);
      if (parsed && parsed.name && parsed.className) {
        signInStudent(parsed.name, parsed.className);
      }
    } catch (e) {}
  }
}

function renderSavedProfiles() {
  const wrap = document.getElementById('saved-profiles-wrap');
  const list = document.getElementById('saved-profiles-list');
  let profiles = [];
  try {
    profiles = JSON.parse(localStorage.getItem(STORAGE_KEYS.PROFILES) || '[]');
  } catch (e) {}

  if (!profiles.length) {
    wrap.classList.add('hidden');
    return;
  }
  wrap.classList.remove('hidden');
  list.innerHTML = profiles
    .map(p => `<button type="button" class="profile-pill" data-name="${p.name}" data-class="${p.className}">${p.name} – ${p.className}</button>`)
    .join('');

  list.querySelectorAll('.profile-pill').forEach(btn => {
    btn.addEventListener('click', () => signInStudent(btn.dataset.name, btn.dataset.class));
  });
}

function signInStudent(name, className) {
  const key = getStudentStorageKey(name, className);
  appState.user = { name, className, key };
  appState.studentData = loadStudentData(key);
  localStorage.setItem(STORAGE_KEYS.CURRENT_USER, JSON.stringify({ name, className }));

  let profiles = [];
  try {
    profiles = JSON.parse(localStorage.getItem(STORAGE_KEYS.PROFILES) || '[]');
  } catch (e) {}
  profiles = profiles.filter(p => !(p.name === name && p.className === className));
  profiles.unshift({ name, className });
  localStorage.setItem(STORAGE_KEYS.PROFILES, JSON.stringify(profiles.slice(0, 6)));

  // Cập nhật UI header
  const initials = name.split(' ').slice(-2).map(w => w[0]).join('').toUpperCase();
  document.getElementById('student-avatar').textContent = initials || 'HS';
  document.getElementById('display-student-name').textContent = name;
  document.getElementById('display-student-class').textContent = `Lớp ${className}`;

  document.getElementById('login-screen').classList.add('hidden');
  document.getElementById('app-shell').classList.remove('hidden');

  updateWrongBadge();
  renderAllViews();
}

function signOutStudent() {
  if (appState.activeExam && !appState.activeExam.submitted) {
    if (!confirm('Bạn đang làm bài thi thử chưa nộp. Bạn có chắc muốn đăng xuất?')) return;
    clearInterval(appState.activeExam.timerId);
    appState.activeExam = null;
  }
  localStorage.removeItem(STORAGE_KEYS.CURRENT_USER);
  appState.user = null;
  appState.studentData = null;
  document.getElementById('app-shell').classList.add('hidden');
  document.getElementById('login-screen').classList.remove('hidden');
  renderSavedProfiles();
}

// ==================== NAVIGATION ====================
function switchTab(tabName) {
  appState.activeTab = tabName;
  document.querySelectorAll('.tab-panel').forEach(p => p.classList.remove('active'));
  document.getElementById(`tab-${tabName}`).classList.add('active');

  document.querySelectorAll('.nav-tab, .bottom-nav-btn, .drawer-link').forEach(el => {
    el.classList.toggle('active', el.dataset.tab === tabName);
  });

  if (tabName === 'analytics') renderAnalytics();
  if (tabName === 'practice') renderPracticeView();
  if (tabName === 'exam' && !appState.activeExam) renderExamLobby();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function initNavigation() {
  document.querySelectorAll('[data-tab]').forEach(btn => {
    btn.addEventListener('click', () => {
      switchTab(btn.dataset.tab);
      closeDrawer();
    });
  });

  const drawer = document.getElementById('mobile-drawer');
  const openDrawer = () => drawer.classList.remove('hidden');
  const closeDrawer = () => drawer.classList.add('hidden');
  window.closeDrawer = closeDrawer;

  document.getElementById('mobile-menu-btn').addEventListener('click', openDrawer);
  document.getElementById('drawer-close-btn').addEventListener('click', closeDrawer);
  document.getElementById('drawer-backdrop').addEventListener('click', closeDrawer);
  document.getElementById('logout-btn').addEventListener('click', signOutStudent);
  document.getElementById('drawer-logout-btn').addEventListener('click', () => {
    closeDrawer();
    signOutStudent();
  });

  const soundBtn = document.getElementById('sound-toggle-btn');
  const savedSound = localStorage.getItem(STORAGE_KEYS.SOUND);
  if (savedSound === 'false') appState.soundEnabled = false;
  updateSoundIcon();
  soundBtn.addEventListener('click', () => {
    appState.soundEnabled = !appState.soundEnabled;
    localStorage.setItem(STORAGE_KEYS.SOUND, String(appState.soundEnabled));
    updateSoundIcon();
  });
}

function updateSoundIcon() {
  document.getElementById('sound-on-icon').classList.toggle('hidden', !appState.soundEnabled);
  document.getElementById('sound-off-icon').classList.toggle('hidden', appState.soundEnabled);
}

// ==================== TAB 1: KIẾN THỨC TRỌNG TÂM ====================
function getFilteredLessons() {
  const q = appState.searchQuery.trim().toLowerCase();
  return LESSONS_DATA.filter(l => {
    const matchGroup = appState.activeGroupFilter === 'all' || l.group === appState.activeGroupFilter;
    if (!matchGroup) return false;
    if (!q) return true;
    const hay = `${l.title} ${l.topicName} ${l.theory.join(' ')} ${l.formulas.join(' ')}`.toLowerCase();
    return hay.includes(q);
  });
}

function renderKnowledgeSidebar() {
  const sidebar = document.getElementById('lesson-sidebar');
  const lessons = getFilteredLessons();
  if (!lessons.length) {
    sidebar.innerHTML = '<p style="padding:12px;color:#64748b">Không tìm thấy bài học phù hợp.</p>';
    return;
  }

  let html = '';
  let lastTopic = '';
  lessons.forEach(l => {
    if (l.topicName !== lastTopic) {
      html += `<div class="topic-group-header">${l.topicName}</div>`;
      lastTopic = l.topicName;
    }
    const activeClass = l.id === appState.activeLessonId ? 'active' : '';
    html += `
      <button type="button" class="lesson-item-btn ${activeClass}" data-lesson="${l.id}">
        <span style="display:flex;align-items:center;gap:8px;">
          <i class="subject-dot dot-${l.group}"></i>
          <span>${l.title}</span>
        </span>
      </button>
    `;
  });
  sidebar.innerHTML = html;

  sidebar.querySelectorAll('.lesson-item-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      appState.activeLessonId = btn.dataset.lesson;
      renderKnowledgeSidebar();
      renderLessonDetail();
    });
  });
}

function renderLessonDetail() {
  const card = document.getElementById('lesson-detail-card');
  const lesson = LESSONS_DATA.find(l => l.id === appState.activeLessonId) || LESSONS_DATA[0];
  if (!lesson) return;

  card.innerHTML = `
    <div class="lesson-badge-row">
      <span class="badge badge-${lesson.group}">${lesson.groupLabel}</span>
      <span class="badge badge-neutral">${lesson.topicName}</span>
      <span class="badge badge-neutral">${lesson.periods} tiết</span>
    </div>
    <h3 style="font-size:1.25rem;margin-bottom:12px;">${lesson.title}</h3>

    <div class="info-block">
      <h4>🎯 Yêu cầu cần đạt (Bản đặc tả CK1)</h4>
      <ul>${lesson.objectives.map(o => `<li>${o}</li>`).join('')}</ul>
    </div>

    <div class="info-block">
      <h4>📘 Kiến thức trọng tâm cốt lõi</h4>
      <ul>${lesson.theory.map(t => `<li>${t}</li>`).join('')}</ul>
    </div>

    <div class="info-block info-block--formula">
      <h4>📐 Công thức &amp; Phương trình trọng tâm</h4>
      <ul>${lesson.formulas.map(f => `<li>${f}</li>`).join('')}</ul>
    </div>

    <div class="info-block info-block--mistake">
      <h4>⚠️ Lỗi sai hay gặp cần tránh</h4>
      <ul>${lesson.mistakes.map(m => `<li>${m}</li>`).join('')}</ul>
    </div>

    <div style="margin-top:18px;display:flex;flex-wrap:wrap;gap:10px;">
      <button type="button" class="btn btn-primary" id="jump-practice-btn">
        ✍️ Luyện bài tập Bài ${lesson.number} ngay (Đủ 4 dạng)
      </button>
    </div>
  `;

  document.getElementById('jump-practice-btn').addEventListener('click', () => {
    appState.practiceLessonId = lesson.id;
    appState.practiceMode = 'lesson';
    switchTab('practice');
  });
}

function initKnowledgeControls() {
  document.getElementById('lesson-search').addEventListener('input', e => {
    appState.searchQuery = e.target.value;
    renderKnowledgeSidebar();
  });

  document.querySelectorAll('.filter-pill').forEach(pill => {
    pill.addEventListener('click', () => {
      document.querySelectorAll('.filter-pill').forEach(p => p.classList.remove('active'));
      pill.classList.add('active');
      appState.activeGroupFilter = pill.dataset.group;
      const filtered = getFilteredLessons();
      if (filtered.length && !filtered.some(l => l.id === appState.activeLessonId)) {
        appState.activeLessonId = filtered[0].id;
      }
      renderKnowledgeSidebar();
      renderLessonDetail();
    });
  });
}

// ==================== TAB 2: BÀI TẬP ÔN LUYỆN ====================
function initPracticeControls() {
  const byLessonBtn = document.getElementById('mode-by-lesson-btn');
  const wrongBtn = document.getElementById('mode-wrong-bank-btn');

  byLessonBtn.addEventListener('click', () => {
    appState.practiceMode = 'lesson';
    byLessonBtn.classList.add('active', 'btn-primary');
    byLessonBtn.classList.remove('btn-outline');
    wrongBtn.classList.remove('active', 'btn-primary');
    wrongBtn.classList.add('btn-outline');
    renderPracticeView();
  });

  wrongBtn.addEventListener('click', () => {
    appState.practiceMode = 'wrong';
    wrongBtn.classList.add('active', 'btn-primary');
    wrongBtn.classList.remove('btn-outline');
    byLessonBtn.classList.remove('active', 'btn-primary');
    byLessonBtn.classList.add('btn-outline');
    renderPracticeView();
  });
}

function renderPracticeView() {
  const byLessonView = document.getElementById('practice-by-lesson-view');
  const wrongView = document.getElementById('wrong-bank-view');

  if (appState.practiceMode === 'wrong') {
    byLessonView.classList.add('hidden');
    wrongView.classList.remove('hidden');
    renderWrongBank();
    return;
  }

  wrongView.classList.add('hidden');
  byLessonView.classList.remove('hidden');
  renderPracticeSidebar();
  renderPracticeWorkspace();
}

function renderPracticeSidebar() {
  const sidebar = document.getElementById('practice-lesson-sidebar');
  let html = '';
  let lastTopic = '';
  LESSONS_DATA.forEach(l => {
    if (l.topicName !== lastTopic) {
      html += `<div class="topic-group-header">${l.topicName}</div>`;
      lastTopic = l.topicName;
    }
    const qs = EXERCISES_DATA[l.id] || [];
    const doneCount = qs.filter(q => appState.studentData.practiced[q.id]).length;
    const activeClass = l.id === appState.practiceLessonId ? 'active' : '';
    html += `
      <button type="button" class="lesson-item-btn ${activeClass}" data-lesson="${l.id}">
        <span style="display:flex;align-items:center;gap:8px;">
          <i class="subject-dot dot-${l.group}"></i>
          <span>Bài ${l.number}: ${l.title.replace(/^Bài \d+\.\s*/, '')}</span>
        </span>
        <span class="badge badge-neutral">${doneCount}/${qs.length}</span>
      </button>
    `;
  });
  sidebar.innerHTML = html;

  sidebar.querySelectorAll('.lesson-item-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      appState.practiceLessonId = btn.dataset.lesson;
      renderPracticeSidebar();
      renderPracticeWorkspace();
    });
  });
}

function renderPracticeWorkspace() {
  const container = document.getElementById('practice-workspace');
  const lesson = LESSONS_DATA.find(l => l.id === appState.practiceLessonId) || LESSONS_DATA[0];
  const questions = EXERCISES_DATA[lesson.id] || [];

  container.innerHTML = `
    <div style="margin-bottom:16px;border-bottom:1px solid var(--border);padding-bottom:12px;">
      <div class="lesson-badge-row">
        <span class="badge badge-${lesson.group}">${lesson.groupLabel}</span>
        <span class="badge badge-neutral">${questions.length} câu hỏi (Đủ 4 dạng)</span>
      </div>
      <h3 style="margin-bottom:0">${lesson.title}</h3>
    </div>
    <div id="practice-questions-list"></div>
  `;

  const listEl = document.getElementById('practice-questions-list');
  questions.forEach((q, idx) => {
    listEl.appendChild(createExerciseCard(q, idx + 1, lesson));
  });
}

function recordPracticeResult(q, lesson, isCorrect) {
  appState.studentData.practiced[q.id] = {
    correct: isCorrect,
    lessonId: lesson.id,
    topicId: lesson.topicId,
    group: lesson.group,
    level: q.level
  };
  if (isCorrect) {
    appState.studentData.wrongBank = appState.studentData.wrongBank.filter(id => id !== q.id);
    playTone('ok');
  } else {
    if (!appState.studentData.wrongBank.includes(q.id)) {
      appState.studentData.wrongBank.push(q.id);
    }
    playTone('err');
  }
  saveStudentData();
  renderPracticeSidebar();
}

function createExerciseCard(q, index, lesson) {
  const card = document.createElement('div');
  card.className = 'question-card';
  const typeLabel = {
    mcq: 'Nhiều lựa chọn',
    tf: 'Đúng – Sai (4 ý)',
    short: 'Trả lời ngắn',
    essay: 'Tự luận (Rubric)'
  }[q.type];

  card.innerHTML = `
    <div class="q-header">
      <span class="q-title">Câu ${index}</span>
      <div class="q-meta-badges">
        <span class="badge badge-neutral">${typeLabel}</span>
        <span class="badge badge-${lesson.group}">${q.level}</span>
      </div>
    </div>
    <div class="q-stem">${q.stem}</div>
    <div class="q-body"></div>
    <div class="q-feedback"></div>
  `;

  const body = card.querySelector('.q-body');
  const fb = card.querySelector('.q-feedback');

  if (q.type === 'mcq') {
    const letters = ['A', 'B', 'C', 'D'];
    const wrap = document.createElement('div');
    wrap.className = 'options-list';
    q.options.forEach((opt, i) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'option-btn';
      btn.innerHTML = `<strong>${letters[i]}.</strong> <span>${opt}</span>`;
      btn.addEventListener('click', () => {
        wrap.querySelectorAll('.option-btn').forEach((b, bi) => {
          b.disabled = true;
          if (bi === q.answer) b.classList.add('correct');
          else if (bi === i) b.classList.add('wrong');
        });
        const ok = i === q.answer;
        recordPracticeResult(q, lesson, ok);
        fb.innerHTML = `<div class="feedback-box ${ok ? 'ok' : 'err'}">
          <strong>${ok ? '✅ Chính xác!' : `❌ Chưa đúng (Đáp án đúng: ${letters[q.answer]}).`}</strong> ${q.explain}
        </div>`;
      });
      wrap.appendChild(btn);
    });
    body.appendChild(wrap);
  } else if (q.type === 'tf') {
    const selections = Array(q.items.length).fill(null);
    q.items.forEach((item, i) => {
      const row = document.createElement('div');
      row.className = 'tf-row';
      row.innerHTML = `
        <span>${item.text}</span>
        <div class="tf-actions">
          <button type="button" class="tf-btn" data-val="true">Đúng</button>
          <button type="button" class="tf-btn" data-val="false">Sai</button>
        </div>
      `;
      row.querySelectorAll('.tf-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          row.querySelectorAll('.tf-btn').forEach(b => b.classList.remove('selected'));
          btn.classList.add('selected');
          selections[i] = btn.dataset.val === 'true';
        });
      });
      body.appendChild(row);
    });
    const checkBtn = document.createElement('button');
    checkBtn.type = 'button';
    checkBtn.className = 'btn btn-primary btn-sm';
    checkBtn.textContent = 'Kiểm tra Đúng – Sai';
    checkBtn.addEventListener('click', () => {
      if (selections.some(v => v === null)) {
        fb.innerHTML = '<div class="feedback-box err">Vui lòng chọn Đúng hoặc Sai cho cả 4 ý.</div>';
        return;
      }
      let rightCount = 0;
      body.querySelectorAll('.tf-row').forEach((row, i) => {
        const expected = q.items[i].ans;
        const chosen = selections[i];
        if (chosen === expected) rightCount++;
        row.querySelectorAll('.tf-btn').forEach(b => {
          b.disabled = true;
          const bVal = b.dataset.val === 'true';
          if (bVal === expected) b.classList.add('correct');
          else if (bVal === chosen && chosen !== expected) b.classList.add('wrong');
        });
      });
      const ok = rightCount === q.items.length;
      recordPracticeResult(q, lesson, ok);
      fb.innerHTML = `<div class="feedback-box ${ok ? 'ok' : 'err'}">
        <strong>Đúng ${rightCount}/${q.items.length} ý.</strong> ${q.explain}
      </div>`;
    });
    body.appendChild(checkBtn);
  } else if (q.type === 'short') {
    const row = document.createElement('div');
    row.className = 'short-answer-row';
    row.innerHTML = `
      <input type="text" class="form-input" placeholder="Nhập đáp án (ví dụ: 1,73 hoặc 4,96 lít)...">
      <button type="button" class="btn btn-primary btn-sm">Kiểm tra</button>
    `;
    const input = row.querySelector('input');
    const btn = row.querySelector('button');
    btn.addEventListener('click', () => {
      const ok = isShortAnswerCorrect(input.value, q.accepted);
      recordPracticeResult(q, lesson, ok);
      fb.innerHTML = `<div class="feedback-box ${ok ? 'ok' : 'err'}">
        <strong>${ok ? '✅ Chính xác!' : `❌ Chưa khớp (Đáp án: ${q.displayAnswer}).`}</strong> ${q.explain}
      </div>`;
    });
    body.appendChild(row);
  } else if (q.type === 'essay') {
    body.innerHTML = `
      <textarea class="form-input" rows="3" placeholder="Nháp hoặc gõ câu trả lời của em tại đây trước khi đối chiếu Rubric..."></textarea>
      <div style="margin-top:8px;">
        <button type="button" class="btn btn-outline btn-sm show-rubric-btn">Xem Rubric &amp; Tự chấm (1,0 điểm)</button>
      </div>
      <div class="rubric-box hidden">
        <p style="font-weight:700;margin-bottom:6px;">Tick vào các ý em đã làm đúng để tự chấm:</p>
        ${q.rubric.map((r, ri) => `
          <label class="rubric-item">
            <input type="checkbox" data-pts="${r.points}" data-idx="${ri}">
            <span><strong>(+${r.points.toFixed(2).replace('.', ',')}đ)</strong> ${r.text}</span>
          </label>
        `).join('')}
        ${q.diagramSvg ? `<div class="answer-diagram-wrap">${q.diagramSvg}<div class="answer-diagram-caption">${q.diagramCaption || 'Hình vẽ minh họa đáp án chuẩn'}</div></div>` : ''}
        <div class="rubric-score-line" style="margin-top:8px;font-weight:700;color:var(--primary);">Tổng điểm tự luận: 0,00 / 1,00 điểm</div>
      </div>
    `;
    const showBtn = body.querySelector('.show-rubric-btn');
    const rBox = body.querySelector('.rubric-box');
    const scoreLine = body.querySelector('.rubric-score-line');
    showBtn.addEventListener('click', () => {
      rBox.classList.toggle('hidden');
    });
    rBox.querySelectorAll('input[type="checkbox"]').forEach(cb => {
      cb.addEventListener('change', () => {
        let sum = 0;
        rBox.querySelectorAll('input[type="checkbox"]:checked').forEach(c => {
          sum += Number(c.dataset.pts);
        });
        scoreLine.textContent = `Tổng điểm tự luận: ${sum.toFixed(2).replace('.', ',')} / 1,00 điểm`;
        recordPracticeResult(q, lesson, sum >= 0.75);
      });
    });
  }

  return card;
}

function renderWrongBank() {
  const wrongView = document.getElementById('wrong-bank-view');
  const ids = appState.studentData.wrongBank;
  if (!ids.length) {
    wrongView.innerHTML = `
      <div class="lesson-detail-card" style="text-align:center;padding:32px;">
        <h3>🎉 Kho câu sai đang trống!</h3>
        <p style="color:var(--text-muted)">Em chưa có câu làm sai nào cần ôn lại. Hãy tiếp tục luyện tập thêm các bài học nhé.</p>
      </div>
    `;
    return;
  }

  wrongView.innerHTML = `<h3 style="margin-bottom:12px;">Kho câu sai cần ôn lại (${ids.length} câu)</h3><div id="wrong-list"></div>`;
  const listEl = document.getElementById('wrong-list');
  let count = 0;
  LESSONS_DATA.forEach(lesson => {
    const qs = EXERCISES_DATA[lesson.id] || [];
    qs.forEach(q => {
      if (ids.includes(q.id)) {
        count++;
        listEl.appendChild(createExerciseCard(q, count, lesson));
      }
    });
  });
}

// ==================== TAB 3: PHÒNG THI THỬ 90 PHÚT ====================
function renderExamLobby() {
  document.getElementById('exam-lobby').classList.remove('hidden');
  document.getElementById('exam-room').classList.add('hidden');
  document.getElementById('exam-result-view').classList.add('hidden');

  const grid = document.getElementById('exam-cards-grid');
  grid.innerHTML = MOCK_EXAMS_DATA.map(ex => `
    <div class="exam-card">
      <div>
        <div class="lesson-badge-row">
          <span class="badge badge-vatli">90 phút</span>
          <span class="badge badge-hoahoc">21 câu • Thang 10đ</span>
          <span class="badge badge-sinhhoc">Biên soạn mới</span>
        </div>
        <h3>${ex.title}</h3>
        <p style="color:var(--text-muted);font-size:0.92rem;">${ex.description}</p>
        <ul style="font-size:0.88rem;color:var(--text-muted);padding-left:18px;margin-bottom:0;">
          <li>Phần I.1: 12 câu Nhiều lựa chọn (3,0 điểm)</li>
          <li>Phần I.2: 2 câu Đúng – Sai / 8 ý (2,0 điểm)</li>
          <li>Phần I.3: 4 câu Trả lời ngắn (2,0 điểm)</li>
          <li>Phần II: 3 câu Tự luận có Rubric 0,25đ/ý (3,0 điểm)</li>
        </ul>
      </div>
      <button type="button" class="btn btn-primary btn-block start-exam-btn" data-exam="${ex.id}">
        ⏱️ Bắt đầu làm bài thi (90 phút)
      </button>
    </div>
  `).join('');

  grid.querySelectorAll('.start-exam-btn').forEach(btn => {
    btn.addEventListener('click', () => startMockExam(btn.dataset.exam));
  });
}

function startMockExam(examId) {
  const exam = MOCK_EXAMS_DATA.find(e => e.id === examId);
  if (!exam) return;

  appState.activeExam = {
    exam,
    answers: {}, // { q1: 0, q13: {0:true...}, q15: '1,51', q19: '...' }
    flagged: new Set(),
    secondsLeft: exam.durationMinutes * 60,
    timerId: null,
    submitted: false,
    essayChecks: {} // { 'ea-q19-0': true }
  };

  document.getElementById('exam-lobby').classList.add('hidden');
  document.getElementById('exam-result-view').classList.add('hidden');
  document.getElementById('exam-room').classList.remove('hidden');
  document.getElementById('active-exam-title').textContent = exam.title;

  renderExamQuestions();
  renderExamNavigator();
  startExamTimer();
}

function startExamTimer() {
  const display = document.getElementById('exam-timer-display');
  const box = document.getElementById('exam-timer-box');

  const update = () => {
    const s = appState.activeExam.secondsLeft;
    const m = Math.floor(s / 60);
    const sec = s % 60;
    display.textContent = `${String(m).padStart(2, '0')}:${String(sec).padStart(2, '0')}`;
    box.classList.toggle('urgent', s <= 300);
    if (s <= 0) {
      clearInterval(appState.activeExam.timerId);
      submitMockExam(true);
    } else {
      appState.activeExam.secondsLeft--;
    }
  };
  update();
  appState.activeExam.timerId = setInterval(update, 1000);
}

function isExamQuestionAnswered(num) {
  const st = appState.activeExam;
  const val = st.answers[num];
  if (num <= 12) return typeof val === 'number';
  if (num <= 14) return val && Object.keys(val).length === 4;
  return typeof val === 'string' && val.trim().length > 0;
}

function renderExamNavigator() {
  const grid = document.getElementById('exam-question-grid');
  let html = '';
  for (let i = 1; i <= 21; i++) {
    const done = isExamQuestionAnswered(i);
    const flagged = appState.activeExam.flagged.has(i);
    html += `<button type="button" class="q-nav-btn ${done ? 'done' : ''} ${flagged ? 'flagged' : ''}" data-goto="${i}">${i}</button>`;
  }
  grid.innerHTML = html;
  grid.querySelectorAll('.q-nav-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const target = document.getElementById(`exam-q-card-${btn.dataset.goto}`);
      if (target) target.scrollIntoView({ behavior: 'smooth', block: 'center' });
    });
  });
}

function renderExamQuestions() {
  const container = document.getElementById('exam-questions-container');
  const ex = appState.activeExam.exam;
  const letters = ['A', 'B', 'C', 'D'];
  let html = '<h3>I. TRẮC NGHIỆM (7,0 điểm)</h3><h4>1. Nhiều lựa chọn (3,0 điểm)</h4>';

  ex.mcq.forEach(q => {
    html += `
      <div class="question-card" id="exam-q-card-${q.num}">
        <div class="q-header">
          <span class="q-title">Câu ${q.num}</span>
          <button type="button" class="btn btn-outline btn-sm flag-btn" data-flag="${q.num}">🔖 Xem lại</button>
        </div>
        <div class="q-stem">${q.stem}</div>
        <div class="options-list">
          ${q.options.map((o, idx) => `
            <button type="button" class="option-btn exam-mcq-opt" data-q="${q.num}" data-idx="${idx}">
              <strong>${letters[idx]}.</strong> <span>${o}</span>
            </button>
          `).join('')}
        </div>
      </div>
    `;
  });

  html += '<h4>2. Đúng – Sai (2,0 điểm)</h4>';
  ex.tf.forEach(q => {
    html += `
      <div class="question-card" id="exam-q-card-${q.num}">
        <div class="q-header">
          <span class="q-title">Câu ${q.num}</span>
          <button type="button" class="btn btn-outline btn-sm flag-btn" data-flag="${q.num}">🔖 Xem lại</button>
        </div>
        <div class="q-stem">${q.stem}</div>
        ${q.items.map((it, idx) => `
          <div class="tf-row">
            <span>${it.text}</span>
            <div class="tf-actions">
              <button type="button" class="tf-btn exam-tf-btn" data-q="${q.num}" data-sub="${idx}" data-val="true">Đúng</button>
              <button type="button" class="tf-btn exam-tf-btn" data-q="${q.num}" data-sub="${idx}" data-val="false">Sai</button>
            </div>
          </div>
        `).join('')}
      </div>
    `;
  });

  html += '<h4>3. Trả lời ngắn (2,0 điểm)</h4>';
  ex.short.forEach(q => {
    html += `
      <div class="question-card" id="exam-q-card-${q.num}">
        <div class="q-header">
          <span class="q-title">Câu ${q.num}</span>
          <button type="button" class="btn btn-outline btn-sm flag-btn" data-flag="${q.num}">🔖 Xem lại</button>
        </div>
        <div class="q-stem">${q.stem}</div>
        <input type="text" class="form-input exam-short-input" data-q="${q.num}" placeholder="Nhập đáp án ngắn gọn...">
      </div>
    `;
  });

  html += '<h3>II. TỰ LUẬN (3,0 điểm)</h3>';
  ex.essay.forEach(q => {
    html += `
      <div class="question-card" id="exam-q-card-${q.num}">
        <div class="q-header">
          <span class="q-title">Câu ${q.num} (1,0 điểm)</span>
          <button type="button" class="btn btn-outline btn-sm flag-btn" data-flag="${q.num}">🔖 Xem lại</button>
        </div>
        <div class="q-stem">${q.stem}</div>
        <textarea class="form-input exam-essay-input" data-q="${q.num}" rows="4" placeholder="Làm bài trên giấy hoặc ghi tóm tắt câu trả lời tại đây (sau khi nộp sẽ có Rubric tự chấm từng ý 0,25đ)..."></textarea>
      </div>
    `;
  });

  container.innerHTML = html;

  container.querySelectorAll('.flag-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const n = Number(btn.dataset.flag);
      if (appState.activeExam.flagged.has(n)) appState.activeExam.flagged.delete(n);
      else appState.activeExam.flagged.add(n);
      renderExamNavigator();
    });
  });

  container.querySelectorAll('.exam-mcq-opt').forEach(btn => {
    btn.addEventListener('click', () => {
      const qNum = Number(btn.dataset.q);
      const idx = Number(btn.dataset.idx);
      appState.activeExam.answers[qNum] = idx;
      container.querySelectorAll(`.exam-mcq-opt[data-q="${qNum}"]`).forEach(b => b.classList.remove('selected'));
      btn.classList.add('selected');
      renderExamNavigator();
    });
  });

  container.querySelectorAll('.exam-tf-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const qNum = Number(btn.dataset.q);
      const sub = Number(btn.dataset.sub);
      const val = btn.dataset.val === 'true';
      if (!appState.activeExam.answers[qNum]) appState.activeExam.answers[qNum] = {};
      appState.activeExam.answers[qNum][sub] = val;
      container.querySelectorAll(`.exam-tf-btn[data-q="${qNum}"][data-sub="${sub}"]`).forEach(b => b.classList.remove('selected'));
      btn.classList.add('selected');
      renderExamNavigator();
    });
  });

  container.querySelectorAll('.exam-short-input, .exam-essay-input').forEach(inp => {
    inp.addEventListener('input', () => {
      appState.activeExam.answers[Number(inp.dataset.q)] = inp.value;
      renderExamNavigator();
    });
  });
}

function submitMockExam(auto = false) {
  const st = appState.activeExam;
  if (!st || st.submitted) return;
  if (!auto && !confirm('Xác nhận nộp bài và chấm điểm Trắc nghiệm?')) return;

  clearInterval(st.timerId);
  st.submitted = true;
  const ex = st.exam;
  const timeUsedSec = ex.durationMinutes * 60 - st.secondsLeft;

  let mcScore = 0;
  ex.mcq.forEach(q => {
    if (st.answers[q.num] === q.answer) mcScore += 0.25;
  });

  let tfScore = 0;
  ex.tf.forEach(q => {
    const ansObj = st.answers[q.num] || {};
    q.items.forEach((it, idx) => {
      if (ansObj[idx] === it.ans) tfScore += 0.25;
    });
  });

  let shortScore = 0;
  ex.short.forEach(q => {
    if (isShortAnswerCorrect(st.answers[q.num], q.accepted)) shortScore += 0.5;
  });

  const tnScore = mcScore + tfScore + shortScore;
  const record = {
    examId: ex.id,
    title: ex.title,
    date: new Date().toLocaleString('vi-VN'),
    mcScore,
    tfScore,
    shortScore,
    essayScore: 0,
    totalScore: tnScore,
    timeUsedSec
  };
  appState.studentData.examHistory.unshift(record);
  saveStudentData();

  document.getElementById('exam-room').classList.add('hidden');
  renderExamResult(record);
}

function renderExamResult(record) {
  const st = appState.activeExam;
  const ex = st.exam;
  const letters = ['A', 'B', 'C', 'D'];
  const view = document.getElementById('exam-result-view');
  view.classList.remove('hidden');

  const updateTotalBanner = () => {
    const total = record.mcScore + record.tfScore + record.shortScore + record.essayScore;
    record.totalScore = total;
    saveStudentData();
    const scoreEl = document.getElementById('exam-total-score-num');
    if (scoreEl) scoreEl.textContent = total.toFixed(2).replace('.', ',');
    const essayEl = document.getElementById('exam-essay-score-num');
    if (essayEl) essayEl.textContent = record.essayScore.toFixed(2).replace('.', ',');
    if (total >= 8.0) {
      playTone('win');
      launchConfetti();
    }
  };

  view.innerHTML = `
    <div class="lesson-detail-card" style="margin-bottom:16px;">
      <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:12px;">
        <div>
          <h3>Kết quả: ${ex.title}</h3>
          <p style="color:var(--text-muted);margin-bottom:0;">Thời gian làm bài: ${Math.floor(record.timeUsedSec / 60)} phút ${record.timeUsedSec % 60} giây</p>
        </div>
        <div style="text-align:right;">
          <div style="font-size:2rem;font-weight:800;color:var(--primary);"><span id="exam-total-score-num">${record.totalScore.toFixed(2).replace('.', ',')}</span> / 10,00</div>
          <small style="color:var(--text-muted)">Trắc nghiệm: ${(record.mcScore + record.tfScore + record.shortScore).toFixed(2).replace('.', ',')}đ • Tự luận: <span id="exam-essay-score-num">0,00</span>đ</small>
        </div>
      </div>
      <div style="margin-top:14px;display:flex;flex-wrap:wrap;gap:10px;">
        <button type="button" class="btn btn-primary btn-sm" id="back-to-exam-lobby-btn">← Quay lại danh sách đề</button>
        <button type="button" class="btn btn-outline btn-sm" id="goto-analytics-btn">📊 Xem Phiếu kết quả</button>
      </div>
    </div>

    <div class="lesson-detail-card">
      <h3>Đối chiếu đáp án Trắc nghiệm &amp; Tự chấm Rubric Tự luận</h3>
      <p style="color:var(--text-muted)">Hãy tick vào các ý Tự luận (Câu 19, 20, 21) em làm đúng để cộng điểm tự luận (tối đa 3,00 điểm).</p>

      <h4>1. Nhiều lựa chọn (${record.mcScore.toFixed(2).replace('.', ',')} / 3,00đ)</h4>
      ${ex.mcq.map(q => {
        const chosen = st.answers[q.num];
        const ok = chosen === q.answer;
        return `<div class="feedback-box ${ok ? 'ok' : 'err'}" style="margin-bottom:8px;">
          <strong>Câu ${q.num}:</strong> Bạn chọn <strong>${typeof chosen === 'number' ? letters[chosen] : 'Chưa làm'}</strong> • Đáp án đúng: <strong>${letters[q.answer]}</strong>. ${q.explain}
        </div>`;
      }).join('')}

      <h4 style="margin-top:14px;">2. Đúng – Sai (${record.tfScore.toFixed(2).replace('.', ',')} / 2,00đ)</h4>
      ${ex.tf.map(q => {
        const ansObj = st.answers[q.num] || {};
        return `<div class="question-card">
          <strong>Câu ${q.num}:</strong> ${q.items.map((it, idx) => {
            const c = ansObj[idx];
            const ok = c === it.ans;
            return `<div style="margin-top:4px;color:${ok ? '#15803d' : '#b91c1c'}">${ok ? '✅' : '❌'} ${it.text} → Đáp án: <strong>${it.ans ? 'Đúng' : 'Sai'}</strong></div>`;
          }).join('')}
          <div style="margin-top:6px;font-size:0.88rem;color:var(--text-muted)">${q.explain}</div>
        </div>`;
      }).join('')}

      <h4 style="margin-top:14px;">3. Trả lời ngắn (${record.shortScore.toFixed(2).replace('.', ',')} / 2,00đ)</h4>
      ${ex.short.map(q => {
        const ok = isShortAnswerCorrect(st.answers[q.num], q.accepted);
        return `<div class="feedback-box ${ok ? 'ok' : 'err'}" style="margin-bottom:8px;">
          <strong>Câu ${q.num}:</strong> Bạn ghi "<strong>${st.answers[q.num] || 'Trống'}</strong>" • Đáp án chuẩn: <strong>${q.displayAnswer}</strong>. ${q.explain}
        </div>`;
      }).join('')}

      <h4 style="margin-top:14px;">4. Tự luận – Tick Rubric tự chấm (mỗi ý 0,25đ)</h4>
      ${ex.essay.map(q => `
        <div class="question-card">
          <div class="q-stem"><strong>Câu ${q.num}:</strong> ${q.stem}</div>
          <div style="font-size:0.88rem;color:var(--text-muted);margin-bottom:8px;">Bài làm của em: <em>${st.answers[q.num] || '(Làm trên giấy)'}</em></div>
          <div class="rubric-box">
            ${q.rubric.map((r, ri) => `
              <label class="rubric-item">
                <input type="checkbox" class="exam-rubric-cb" data-pts="${r.points}">
                <span><strong>(+0,25đ)</strong> ${r.text}</span>
              </label>
            `).join('')}
            ${q.diagramSvg ? `<div class="answer-diagram-wrap">${q.diagramSvg}<div class="answer-diagram-caption">${q.diagramCaption || 'Hình vẽ minh họa đáp án chuẩn'}</div></div>` : ''}
          </div>
        </div>
      `).join('')}
    </div>
  `;

  document.getElementById('back-to-exam-lobby-btn').addEventListener('click', () => {
    appState.activeExam = null;
    renderExamLobby();
  });
  document.getElementById('goto-analytics-btn').addEventListener('click', () => {
    appState.activeExam = null;
    switchTab('analytics');
  });

  view.querySelectorAll('.exam-rubric-cb').forEach(cb => {
    cb.addEventListener('change', () => {
      let sum = 0;
      view.querySelectorAll('.exam-rubric-cb:checked').forEach(c => {
        sum += Number(c.dataset.pts);
      });
      record.essayScore = sum;
      updateTotalBanner();
    });
  });

  if (record.totalScore >= 8.0) {
    playTone('win');
    launchConfetti();
  }
}

function initExamControls() {
  document.getElementById('exam-submit-btn').addEventListener('click', () => submitMockExam(false));
  document.getElementById('exam-exit-btn').addEventListener('click', () => {
    if (appState.activeExam && !appState.activeExam.submitted) {
      if (!confirm('Thoát phòng thi thử? Tiến trình làm bài hiện tại sẽ không được lưu.')) return;
      clearInterval(appState.activeExam.timerId);
    }
    appState.activeExam = null;
    renderExamLobby();
  });
}

// ==================== TAB 4: BẢNG THÀNH TÍCH & PHIẾU IN ====================
function computeAnalytics() {
  const practicedEntries = Object.values(appState.studentData.practiced);
  const totalPracticed = practicedEntries.length;
  const totalCorrect = practicedEntries.filter(p => p.correct).length;
  const lessonsDoneSet = new Set(practicedEntries.map(p => p.lessonId));

  const byGroup = {
    modau: { label: 'Mở đầu', total: 0, ok: 0 },
    vatli: { label: 'Vật lí', total: 0, ok: 0 },
    hoahoc: { label: 'Hóa học', total: 0, ok: 0 },
    sinhhoc: { label: 'Sinh học', total: 0, ok: 0 }
  };
  const byLevel = {
    'Biết': { total: 0, ok: 0 },
    'Hiểu': { total: 0, ok: 0 },
    'Vận dụng': { total: 0, ok: 0 }
  };
  const byTopic = {};
  TOPICS_DATA.forEach(t => {
    byTopic[t.id] = { name: t.name, total: 0, ok: 0 };
  });

  practicedEntries.forEach(p => {
    if (byGroup[p.group]) {
      byGroup[p.group].total++;
      if (p.correct) byGroup[p.group].ok++;
    }
    if (byLevel[p.level]) {
      byLevel[p.level].total++;
      if (p.correct) byLevel[p.level].ok++;
    }
    if (byTopic[p.topicId]) {
      byTopic[p.topicId].total++;
      if (p.correct) byTopic[p.topicId].ok++;
    }
  });

  const bestExam = appState.studentData.examHistory.reduce((max, e) => Math.max(max, e.totalScore), 0);
  return { totalPracticed, totalCorrect, lessonsDoneCount: lessonsDoneSet.size, byGroup, byLevel, byTopic, bestExam };
}

function renderBarRow(label, ok, total, colorVar = 'var(--primary)') {
  const pct = total ? Math.round((ok / total) * 100) : 0;
  return `
    <div class="bar-row">
      <div class="bar-label-row">
        <span>${label}</span>
        <span>${ok}/${total} (${pct}%)</span>
      </div>
      <div class="bar-track">
        <div class="bar-fill" style="width:${pct}%;background:${colorVar}"></div>
      </div>
    </div>
  `;
}

function renderAnalytics() {
  const dash = document.getElementById('analytics-dashboard');
  const stats = computeAnalytics();
  const accPct = stats.totalPracticed ? Math.round((stats.totalCorrect / stats.totalPracticed) * 100) : 0;

  // Đề xuất bài cần ôn gấp
  const urgentLessons = LESSONS_DATA.filter(l => {
    const qs = EXERCISES_DATA[l.id] || [];
    const done = qs.filter(q => appState.studentData.practiced[q.id]);
    if (!done.length) return true;
    const ok = done.filter(q => appState.studentData.practiced[q.id].correct).length;
    return ok / done.length < 0.6;
  }).slice(0, 4);

  dash.innerHTML = `
    <div class="stats-cards">
      <div class="stat-card">
        <div class="stat-value">${stats.lessonsDoneCount} / 23</div>
        <div class="stat-label">Bài học đã luyện tập</div>
      </div>
      <div class="stat-card">
        <div class="stat-value">${stats.totalPracticed}</div>
        <div class="stat-label">Tổng câu đã làm</div>
      </div>
      <div class="stat-card">
        <div class="stat-value">${accPct}%</div>
        <div class="stat-label">Tỉ lệ làm đúng chung</div>
      </div>
      <div class="stat-card">
        <div class="stat-value">${stats.bestExam.toFixed(2).replace('.', ',')}</div>
        <div class="stat-label">Điểm thi thử cao nhất</div>
      </div>
    </div>

    <div class="chart-grid">
      <div class="chart-card">
        <h4>📊 Tỉ lệ đúng theo Phân môn &amp; Mức độ</h4>
        ${renderBarRow('Mở đầu', stats.byGroup.modau.ok, stats.byGroup.modau.total, 'var(--modau)')}
        ${renderBarRow('Vật lí (Bài 2–6)', stats.byGroup.vatli.ok, stats.byGroup.vatli.total, 'var(--vatli)')}
        ${renderBarRow('Hóa học (Bài 18–28)', stats.byGroup.hoahoc.ok, stats.byGroup.hoahoc.total, 'var(--hoahoc)')}
        ${renderBarRow('Sinh học (Bài 36–41)', stats.byGroup.sinhhoc.ok, stats.byGroup.sinhhoc.total, 'var(--sinhhoc)')}
        <hr style="border:none;border-top:1px dashed var(--border);margin:12px 0;">
        ${renderBarRow('Mức độ Nhận biết', stats.byLevel['Biết'].ok, stats.byLevel['Biết'].total, '#0f766e')}
        ${renderBarRow('Mức độ Thông hiểu', stats.byLevel['Hiểu'].ok, stats.byLevel['Hiểu'].total, '#0284c7')}
        ${renderBarRow('Mức độ Vận dụng', stats.byLevel['Vận dụng'].ok, stats.byLevel['Vận dụng'].total, '#d97706')}
      </div>

      <div class="chart-card">
        <h4>📚 Tiến độ theo 7 Chủ đề Ma trận CK1</h4>
        ${TOPICS_DATA.map(t => renderBarRow(t.name, stats.byTopic[t.id].ok, stats.byTopic[t.id].total)).join('')}
      </div>
    </div>

    <div class="chart-card" style="margin-bottom:16px;">
      <h4>🎯 Đề xuất bài học cần ôn gấp</h4>
      <div style="display:flex;flex-wrap:wrap;gap:8px;">
        ${urgentLessons.map(l => `<button type="button" class="btn btn-outline btn-sm urgent-jump" data-lesson="${l.id}">Bài ${l.number}: ${l.title.replace(/^Bài \d+\.\s*/, '')}</button>`).join('')}
      </div>
    </div>

    <div class="chart-card">
      <h4>📝 Lịch sử Thi thử 90 phút</h4>
      ${appState.studentData.examHistory.length ? `
        <div class="table-scroll">
          <table class="data-table">
            <thead>
              <tr><th>Đề thi</th><th>Thời gian nộp</th><th>Trắc nghiệm (7đ)</th><th>Tự luận (3đ)</th><th>Tổng điểm</th></tr>
            </thead>
            <tbody>
              ${appState.studentData.examHistory.map(e => `
                <tr>
                  <td>${e.title}</td>
                  <td>${e.date}</td>
                  <td>${(e.mcScore + e.tfScore + e.shortScore).toFixed(2).replace('.', ',')}</td>
                  <td>${e.essayScore.toFixed(2).replace('.', ',')}</td>
                  <td><strong>${e.totalScore.toFixed(2).replace('.', ',')}</strong></td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      ` : '<p style="color:var(--text-muted);margin-bottom:0;">Em chưa hoàn thành bài thi thử nào. Hãy vào mục "Phòng thi thử 90\'" để thử sức nhé!</p>'}
    </div>
  `;

  dash.querySelectorAll('.urgent-jump').forEach(btn => {
    btn.addEventListener('click', () => {
      appState.practiceLessonId = btn.dataset.lesson;
      appState.practiceMode = 'lesson';
      switchTab('practice');
    });
  });
}

function initPrintReport() {
  document.getElementById('print-report-btn').addEventListener('click', () => {
    const sheet = document.getElementById('print-report-sheet');
    const stats = computeAnalytics();
    const accPct = stats.totalPracticed ? Math.round((stats.totalCorrect / stats.totalPracticed) * 100) : 0;
    const latestExam = appState.studentData.examHistory[0];

    sheet.innerHTML = `
      <div class="print-header">
        <div class="logo-wrap logo-wrap--lg" style="width:68px;height:68px;">
          <img src="./logo.png" alt="Logo trường" class="school-logo" onerror="this.style.display='none';this.nextElementSibling.style.display='flex';">
          <div class="logo-fallback" aria-hidden="true">PH</div>
        </div>
        <div>
          <div style="font-weight:800;font-size:14pt;color:#0f766e;">TRƯỜNG TH &amp; THCS PHƯỚC HƯNG</div>
          <div style="font-weight:700;font-size:12pt;">PHIẾU KẾT QUẢ ÔN TẬP &amp; LUYỆN THI CUỐI KÌ I – KHTN 9</div>
          <div style="font-size:10pt;color:#475569;">Chương trình Giáo dục phổ thông 2018 • Năm học 2026–2027</div>
        </div>
      </div>

      <p><strong>Họ và tên học sinh:</strong> ${appState.user.name} &nbsp;&nbsp;|&nbsp;&nbsp; <strong>Lớp:</strong> ${appState.user.className}</p>
      <p><strong>Thời điểm xuất phiếu:</strong> ${new Date().toLocaleString('vi-VN')}</p>

      <h4>I. Thống kê luyện tập 23 bài học</h4>
      <table class="print-table">
        <tr><th>Số bài đã luyện</th><th>Tổng câu đã làm</th><th>Tỉ lệ làm đúng</th><th>Số câu sai cần ôn</th></tr>
        <tr>
          <td>${stats.lessonsDoneCount} / 23 bài</td>
          <td>${stats.totalPracticed} câu</td>
          <td>${accPct}%</td>
          <td>${appState.studentData.wrongBank.length} câu</td>
        </tr>
      </table>

      <h4>II. Kết quả bài thi thử gần nhất</h4>
      ${latestExam ? `
        <table class="print-table">
          <tr><th>Đề thi</th><th>Nhiều lựa chọn (3đ)</th><th>Đúng–Sai (2đ)</th><th>Trả lời ngắn (2đ)</th><th>Tự luận (3đ)</th><th>Tổng điểm</th></tr>
          <tr>
            <td>${latestExam.title}</td>
            <td>${latestExam.mcScore.toFixed(2).replace('.', ',')}</td>
            <td>${latestExam.tfScore.toFixed(2).replace('.', ',')}</td>
            <td>${latestExam.shortScore.toFixed(2).replace('.', ',')}</td>
            <td>${latestExam.essayScore.toFixed(2).replace('.', ',')}</td>
            <td><strong>${latestExam.totalScore.toFixed(2).replace('.', ',')}</strong></td>
          </tr>
        </table>
      ` : '<p>Chưa có dữ liệu bài thi thử.</p>'}

      <p style="margin-top:24px;text-align:right;font-style:italic;">Chương trình Giáo dục phổ thông 2018 – Trường TH &amp; THCS Phước Hưng</p>
    `;
    window.print();
  });
}

// ==================== BOOTSTRAP ====================
function renderAllViews() {
  renderKnowledgeSidebar();
  renderLessonDetail();
  renderPracticeView();
  renderExamLobby();
  renderAnalytics();
}

document.addEventListener('DOMContentLoaded', () => {
  initLogin();
  initNavigation();
  initKnowledgeControls();
  initPracticeControls();
  initExamControls();
  initPrintReport();
  initSimulations();
});
