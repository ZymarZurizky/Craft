// Mini Dashboard - Pemeriksaan Kelulusan Mahasiswa
// Passing grade dapat diubah di sini jika diperlukan.
(() => {
  const PASSING_GRADE = 75;

  // DOM elements
  const form = document.getElementById('check-form');
  const nameInput = document.getElementById('student-name');
  const scoreInput = document.getElementById('student-score');
  const tableBody = document.querySelector('#results-table tbody');
  const totalCountEl = document.getElementById('total-count');
  const passCountEl = document.getElementById('pass-count');
  const failCountEl = document.getElementById('fail-count');
  const clearBtn = document.getElementById('btn-clear');
  const passingGradeEl = document.getElementById('passing-grade');
  const nameErrorEl = document.getElementById('name-error');

  // Key for localStorage
  const STORAGE_KEY = 'mini-dashboard-students-v1';

  // Data array
  let students = [];

  // Initialize
  function init() {
    passingGradeEl.textContent = PASSING_GRADE;
    loadFromStorage();
    renderTable();
    attachListeners();
  }

  function attachListeners() {
    form.addEventListener('submit', onFormSubmit);
    clearBtn.addEventListener('click', onClearClicked);

    // Prevent typing digits into the name field
    nameInput.addEventListener('keypress', onNameKeypress);

    // Sanitize input on input event (covers IME/paste edge cases)
    nameInput.addEventListener('input', onNameInput);

    // Handle paste: strip digits from pasted content
    nameInput.addEventListener('paste', onNamePaste);
  }

  function onNameKeypress(e) {
    // If key is a digit, prevent it
    if (/\d/.test(e.key)) {
      e.preventDefault();
      showNameError('Angka tidak diperbolehkan pada kolom nama.');
      // Clear error after short delay
      setTimeout(() => clearNameError(), 1600);
    }
  }

  function onNameInput(e) {
    const old = nameInput.value;
    // Remove any digit characters that may have appeared (e.g., via IME)
    const sanitized = old.replace(/\d+/g, '');
    if (old !== sanitized) {
      const pos = nameInput.selectionStart - (old.length - sanitized.length);
      nameInput.value = sanitized;
      // try to restore caret position
      try {
        nameInput.setSelectionRange(pos, pos);
      } catch (err) { /* ignore */ }
      showNameError('Angka dihapus dari input nama.');
      setTimeout(() => clearNameError(), 1500);
    }
  }

  function onNamePaste(e) {
    e.preventDefault();
    const clipboard = (e.clipboardData || window.clipboardData).getData('text') || '';
    const sanitized = clipboard.replace(/\d+/g, '');
    // Insert sanitized text at caret position
    const start = nameInput.selectionStart;
    const end = nameInput.selectionEnd;
    const before = nameInput.value.slice(0, start);
    const after = nameInput.value.slice(end);
    nameInput.value = before + sanitized + after;
    const newPos = start + sanitized.length;
    try {
      nameInput.setSelectionRange(newPos, newPos);
    } catch (err) { /* ignore */ }
    if (clipboard !== sanitized) {
      showNameError('Angka pada teks yang ditempel telah dihapus.');
      setTimeout(() => clearNameError(), 1500);
    }
  }

  function showNameError(msg) {
    if (nameErrorEl) nameErrorEl.textContent = msg;
  }
  function clearNameError() {
    if (nameErrorEl) nameErrorEl.textContent = '';
  }

  function onFormSubmit(e) {
    e.preventDefault();
    let name = nameInput.value.trim();
    const scoreRaw = scoreInput.value.trim();

    // Validation
    if (!name) {
      alert('Nama tidak boleh kosong.');
      nameInput.focus();
      return;
    }

    // Final check: ensure no digits remain
    if (/\d/.test(name)) {
      alert('Nama tidak boleh mengandung angka. Hapus angka sebelum melanjutkan.');
      nameInput.focus();
      return;
    }

    if (scoreRaw === '') {
      alert('Masukkan nilai (0–100).');
      scoreInput.focus();
      return;
    }
    const score = Number(scoreRaw);
    if (!Number.isFinite(score) || score < 0 || score > 100) {
      alert('Nilai harus berupa angka antara 0 dan 100.');
      scoreInput.focus();
      return;
    }

    const status = score >= PASSING_GRADE ? 'Lulus' : 'Tidak Lulus';

    // Add to array
    const entry = { name, score, status, createdAt: Date.now() };
    students.push(entry);
    saveToStorage();
    renderTable();

    // Reset inputs for next entry
    form.reset();
    nameInput.focus();
  }

  function onClearClicked() {
    if (!students.length) {
      alert('Tidak ada data untuk dihapus.');
      return;
    }
    const ok = confirm('Hapus seluruh data mahasiswa? Tindakan ini tidak dapat dibatalkan.');
    if (!ok) return;
    students = [];
    saveToStorage();
    renderTable();
  }

  function renderTable() {
    // Clear table
    tableBody.innerHTML = '';

    students.forEach((s, idx) => {
      const tr = document.createElement('tr');

      const tdIndex = document.createElement('td');
      tdIndex.textContent = (idx + 1).toString();
      tr.appendChild(tdIndex);

      const tdName = document.createElement('td');
      tdName.textContent = s.name;
      tr.appendChild(tdName);

      const tdScore = document.createElement('td');
      tdScore.textContent = `${s.score}`;
      tr.appendChild(tdScore);

      const tdStatus = document.createElement('td');
      tdStatus.textContent = s.status;
      tdStatus.className = s.status === 'Lulus' ? 'status-pass' : 'status-fail';
      tr.appendChild(tdStatus);

      tableBody.appendChild(tr);
    });

    updateStats();
  }

  function updateStats() {
    const total = students.length;
    const pass = students.filter(s => s.status === 'Lulus').length;
    const fail = total - pass;
    totalCountEl.textContent = `Total: ${total}`;
    passCountEl.textContent = `Lulus: ${pass}`;
    failCountEl.textContent = `Tidak Lulus: ${fail}`;
  }

  function saveToStorage() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(students));
    } catch (err) {
      console.warn('Gagal menyimpan ke localStorage', err);
    }
  }

  function loadFromStorage() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return;
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) students = parsed;
    } catch (err) {
      console.warn('Gagal memuat data dari localStorage', err);
    }
  }

  // Start
  init();
})();