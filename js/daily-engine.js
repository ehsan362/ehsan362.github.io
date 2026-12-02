/**
 * LevelUp 7 · Daily Engine
 * - Deterministic daily rotation synced to Europe/Berlin calendar date
 * - Stores last 2 quiz attempts locally with date & time for the start page
 * - Supports Multiple Choice & Numeric/Text Input + Reading Passages
 */
(function (global) {
  'use strict';

  const HISTORY_STORAGE_KEY = 'levelup7_last_attempts_v1';
  const MAX_STORED_ATTEMPTS = 2;

  function getBerlinDateParts(now) {
    const date = now || new Date();
    try {
      const fmt = new Intl.DateTimeFormat('en-CA', {
        timeZone: 'Europe/Berlin',
        year: 'numeric',
        month: '2-digit',
        day: '2-digit',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: false
      });
      const parts = {};
      for (const p of fmt.formatToParts(date)) {
        if (p.type !== 'literal') parts[p.type] = p.value;
      }
      const year = Number(parts.year);
      const month = Number(parts.month);
      const day = Number(parts.day);
      const hour = Number(parts.hour === '24' ? '0' : parts.hour);
      const minute = Number(parts.minute);
      const second = Number(parts.second);
      return { year, month, day, hour, minute, second };
    } catch (_) {
      return {
        year: date.getFullYear(),
        month: date.getMonth() + 1,
        day: date.getDate(),
        hour: date.getHours(),
        minute: date.getMinutes(),
        second: date.getSeconds()
      };
    }
  }

  function getDailyContext() {
    const p = getBerlinDateParts();
    const dayIndex = Math.floor(Date.UTC(p.year, p.month - 1, p.day) / 86400000);
    const pad = (n) => String(n).padStart(2, '0');
    const iso = `${p.year}-${pad(p.month)}-${pad(p.day)}`;
    const deDate = `${pad(p.day)}.${pad(p.month)}.${p.year}`;
    const weekdays = ['Sonntag', 'Montag', 'Dienstag', 'Mittwoch', 'Donnerstag', 'Freitag', 'Samstag'];
    const weekday = weekdays[new Date(Date.UTC(p.year, p.month - 1, p.day)).getUTCDay()];
    return { ...p, dayIndex, iso, deDate, weekday };
  }

  function createRng(seed) {
    let a = seed >>> 0;
    return function () {
      a |= 0;
      a = (a + 0x6d2b79f5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function seededShuffle(list, rng) {
    const arr = list.slice();
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(rng() * (i + 1));
      const tmp = arr[i];
      arr[i] = arr[j];
      arr[j] = tmp;
    }
    return arr;
  }

  /**
   * Non-repeating daily slice across at least 30 consecutive days (and across cycle boundaries
   * whenever slotsPerCycle >= 60) by splitting large pools into two balanced halves.
   */
  function pickDailyCycle(items, dayIndex, count, salt) {
    if (!items || items.length === 0) return [];
    const perDay = Math.min(count, items.length);
    const slotsPerCycle = Math.max(1, Math.floor(items.length / perDay));
    const cycleIndex = Math.floor(dayIndex / slotsPerCycle);
    const slotIndex = dayIndex % slotsPerCycle;
    const baseSalt = salt || 0;

    // For pools with >= 60 daily slots, partition into two halves of >= 30 slots each.
    // Re-shuffling each half independently per cycle guarantees >= 31 days between any repeats.
    if (slotsPerCycle >= 60) {
      const half = Math.floor(slotsPerCycle / 2);
      const basePerm = seededShuffle(items, createRng(baseSalt + 99991));
      const usableCount = slotsPerCycle * perDay;
      const inFirstHalf = slotIndex < half;
      const subItems = inFirstHalf
        ? basePerm.slice(0, half * perDay)
        : basePerm.slice(half * perDay, usableCount);
      const subSlot = inFirstHalf ? slotIndex : slotIndex - half;
      const subSeed = (cycleIndex + 1) * 2654435761 + baseSalt + (inFirstHalf ? 17 : 89);
      const subShuffled = seededShuffle(subItems, createRng(subSeed));
      return subShuffled.slice(subSlot * perDay, subSlot * perDay + perDay);
    }

    const rng = createRng((cycleIndex + 1) * 2654435761 + baseSalt);
    const shuffled = seededShuffle(items, rng);
    // Rotate the entire cycle permutation by one slot if slot 0 overlaps previous cycle's last slot
    if (cycleIndex > 0 && slotsPerCycle > 1) {
      const prevRng = createRng(cycleIndex * 2654435761 + baseSalt);
      const prevShuffled = seededShuffle(items, prevRng);
      const prevLast = prevShuffled.slice((slotsPerCycle - 1) * perDay, slotsPerCycle * perDay);
      const firstSlot = shuffled.slice(0, perDay);
      if (firstSlot.some((item) => prevLast.includes(item))) {
        const rotated = shuffled.slice(perDay).concat(shuffled.slice(0, perDay));
        return rotated.slice(slotIndex * perDay, slotIndex * perDay + perDay);
      }
    }
    return shuffled.slice(slotIndex * perDay, slotIndex * perDay + perDay);
  }

  function startCountdown(elementId) {
    const el = document.getElementById(elementId);
    if (!el) return;

    function tick() {
      const p = getBerlinDateParts();
      const secsElapsed = p.hour * 3600 + p.minute * 60 + p.second;
      const remaining = Math.max(0, 86400 - secsElapsed);
      const hh = String(Math.floor(remaining / 3600)).padStart(2, '0');
      const mm = String(Math.floor((remaining % 3600) / 60)).padStart(2, '0');
      const ss = String(remaining % 60).padStart(2, '0');
      el.textContent = `${hh}:${mm}:${ss}`;
    }

    tick();
    setInterval(tick, 1000);
  }

  function normalizeText(value) {
    return String(value || '')
      .trim()
      .toLowerCase()
      .replace(/\s+/g, ' ');
  }

  function parseFlexibleNumber(value) {
    const cleaned = String(value || '')
      .trim()
      .replace(/\s+/g, '')
      .replace(/%$/, '')
      .replace(/€$/, '')
      .replace(',', '.');
    if (!cleaned) return NaN;
    if (/^-?\d+\/-?\d+$/.test(cleaned)) {
      const [num, den] = cleaned.split('/').map(Number);
      if (den === 0) return NaN;
      return num / den;
    }
    return Number(cleaned);
  }

  function evaluateAnswer(q, userValue) {
    if (q.type === 'mc') {
      if (userValue === null || userValue === undefined) {
        return { answered: false, correct: false };
      }
      return { answered: true, correct: Number(userValue) === Number(q.answer) };
    }

    const raw = String(userValue || '').trim();
    if (!raw) return { answered: false, correct: false };

    if (q.inputMode === 'number') {
      const num = parseFlexibleNumber(raw);
      if (!Number.isFinite(num)) return { answered: true, correct: false };
      const tol = q.tolerance !== undefined ? q.tolerance : 0.01;
      return { answered: true, correct: Math.abs(num - q.numericAnswer) <= tol };
    }

    const norm = normalizeText(raw);
    const accepted = (q.accept || []).map(normalizeText);
    return { answered: true, correct: accepted.includes(norm) };
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function getScoreFeedback(pct) {
    if (pct === 100) {
      return {
        title: 'Absolutes Boss-Level!',
        text: 'Jede einzelne Aufgabe richtig gelöst. Stark gemacht – morgen warten neue Aufgaben auf dich!'
      };
    }
    if (pct >= 80) {
      return {
        title: 'Stark abgeliefert!',
        text: 'Richtig gutes Ergebnis auf Niveau Mittel bis Schwer. Schau dir kurz die Erklärungen zu den restlichen Punkten an.'
      };
    }
    if (pct >= 55) {
      return {
        title: 'Solide Basis – da geht noch mehr!',
        text: 'Über die Hälfte geschafft. Check die Erklärungen unten, dann sitzt das beim nächsten Daily Drop komplett.'
      };
    }
    return {
      title: 'Guter Start – dranbleiben!',
      text: 'Die Fragen sind bewusst mittel bis schwer. Lies die Lösungen unten in Ruhe durch und probier es direkt nochmal!'
    };
  }

  /**
   * Renders a subject quiz page.
   * config: {
   *   subjectName: string,
   *   sections: [{ id, title, badge, passage?: { title, paragraphs }, questions: [...] }]
   * }
   */
  function mountQuiz(config) {
    const ctx = getDailyContext();
    const dateBadge = document.getElementById('daily-date-badge');
    if (dateBadge) {
      dateBadge.textContent = `${ctx.weekday}, ${ctx.deDate}`;
    }
    startCountdown('daily-countdown');

    const root = document.getElementById('quiz-root');
    const resultBanner = document.getElementById('result-banner');
    const progressFill = document.getElementById('progress-fill');
    const progressLabel = document.getElementById('progress-label');
    const submitBtn = document.getElementById('submit-quiz-btn');
    const submitNote = document.getElementById('submit-note');

    function hashStr(str) {
      let h = 2166136261;
      for (let i = 0; i < str.length; i++) {
        h ^= str.charCodeAt(i);
        h = Math.imul(h, 16777619);
      }
      return h >>> 0;
    }

    const allQuestions = [];
    const answers = new Map();
    let submitted = false;

    config.sections.forEach((sec) => {
      sec.questions.forEach((q) => {
        const clone = { ...q, _sectionTitle: sec.title, _sectionId: sec.id };
        if (clone.type === 'mc' && Array.isArray(clone.options) && clone.options.length > 1) {
          const correctText = clone.options[clone.answer];
          const optRng = createRng(ctx.dayIndex * 1315423911 + hashStr(clone.id));
          clone.options = seededShuffle(clone.options, optRng);
          clone.answer = clone.options.indexOf(correctText);
        }
        allQuestions.push(clone);
      });
      // Replace section questions with shuffled clones so renderQuestions uses balanced options
      sec.questions = allQuestions.slice(allQuestions.length - sec.questions.length);
    });

    function updateProgress() {
      let count = 0;
      for (const q of allQuestions) {
        const val = answers.get(q.id);
        if (q.type === 'mc') {
          if (val !== null && val !== undefined) count++;
        } else {
          if (String(val || '').trim().length > 0) count++;
        }
      }
      const total = allQuestions.length;
      const pct = total ? Math.round((count / total) * 100) : 0;
      if (progressFill) progressFill.style.width = `${pct}%`;
      if (progressLabel) progressLabel.textContent = `${count} / ${total} beantwortet`;
      if (submitNote && !submitted) {
        submitNote.textContent =
          count === total
            ? 'Alle Fragen ausgefüllt – bereit für dein Ergebnis!'
            : `Noch ${total - count} offen (du kannst trotzdem jederzeit abgeben).`;
      }
    }

    function renderQuestions() {
      root.innerHTML = '';
      let globalNum = 0;

      config.sections.forEach((sec) => {
        if (config.sections.length > 1) {
          const divider = document.createElement('div');
          divider.className = 'section-divider';
          divider.innerHTML = `
            <h2>${escapeHtml(sec.title)}</h2>
            <span class="cat-badge">${escapeHtml(sec.badge || `${sec.questions.length} Aufgaben`)}</span>
            <div class="section-line"></div>
          `;
          root.appendChild(divider);
        }

        if (sec.passage) {
          const passageEl = document.createElement('article');
          passageEl.className = 'passage-card';
          const paras = sec.passage.paragraphs.map((p) => `<p>${escapeHtml(p)}</p>`).join('');
          passageEl.innerHTML = `
            <div class="passage-header">
              <h3 class="passage-title">${escapeHtml(sec.passage.title)}</h3>
              <span class="topic-chip">${escapeHtml(sec.passage.tag || 'Lesetext')}</span>
            </div>
            <div class="passage-body">${paras}</div>
          `;
          root.appendChild(passageEl);
        }

        const stack = document.createElement('div');
        stack.className = 'questions-stack';

        sec.questions.forEach((q) => {
          globalNum += 1;
          const card = document.createElement('article');
          card.className = 'question-card';
          card.dataset.qid = q.id;

          const levelClass = q.level === 'Schwer' ? 'schwer' : 'mittel';
          const metaHtml = `
            <div class="q-meta">
              <div class="q-tags">
                <span class="q-num">#${globalNum}</span>
                <span class="q-topic">${escapeHtml(q.topic)}</span>
                <span class="q-level ${levelClass}">${escapeHtml(q.level || 'Mittel')}</span>
              </div>
              <span class="q-status" id="status-${q.id}"></span>
            </div>
          `;

          const promptHtml = `<p class="q-prompt">${q.promptHtml || escapeHtml(q.prompt)}</p>`;

          let bodyHtml = '';
          if (q.type === 'mc') {
            const keys = ['A', 'B', 'C', 'D'];
            const btns = q.options
              .map(
                (opt, idx) => `
                <button type="button" class="option-btn" data-qid="${q.id}" data-idx="${idx}">
                  <span class="option-key">${keys[idx]}</span>
                  <span>${escapeHtml(opt)}</span>
                </button>`
              )
              .join('');
            bodyHtml = `<div class="options-grid">${btns}</div>`;
          } else {
            bodyHtml = `
              <div class="input-row">
                <input
                  type="text"
                  class="answer-input"
                  id="input-${q.id}"
                  data-qid="${q.id}"
                  autocomplete="off"
                  spellcheck="false"
                  placeholder="${escapeHtml(q.placeholder || 'Deine Antwort …')}"
                />
                ${q.unit ? `<span class="input-unit">${escapeHtml(q.unit)}</span>` : ''}
              </div>
              ${q.hint ? `<div class="q-hint">${escapeHtml(q.hint)}</div>` : ''}
            `;
          }

          const explanationHtml = `
            <div class="q-explanation" id="exp-${q.id}">
              <strong>Lösung &amp; Erklärung:</strong> <span id="exp-text-${q.id}"></span>
            </div>
          `;

          card.innerHTML = metaHtml + promptHtml + bodyHtml + explanationHtml;
          stack.appendChild(card);
        });

        root.appendChild(stack);
      });

      // Bind MC events
      root.querySelectorAll('.option-btn').forEach((btn) => {
        btn.addEventListener('click', () => {
          if (submitted) return;
          const qid = btn.dataset.qid;
          const idx = Number(btn.dataset.idx);
          answers.set(qid, idx);

          root.querySelectorAll(`.option-btn[data-qid="${qid}"]`).forEach((b) => {
            b.classList.toggle('selected', Number(b.dataset.idx) === idx);
          });
          updateProgress();
        });
      });

      // Bind Input events
      root.querySelectorAll('.answer-input').forEach((inp) => {
        inp.addEventListener('input', () => {
          if (submitted) return;
          answers.set(inp.dataset.qid, inp.value);
          updateProgress();
        });
      });

      updateProgress();
    }

    function gradeQuiz() {
      submitted = true;
      let score = 0;
      const sectionScores = new Map();

      config.sections.forEach((sec) => {
        sectionScores.set(sec.id, { title: sec.title, correct: 0, total: sec.questions.length });
      });

      allQuestions.forEach((q) => {
        const res = evaluateAnswer(q, answers.get(q.id));
        const card = root.querySelector(`.question-card[data-qid="${q.id}"]`);
        const statusEl = document.getElementById(`status-${q.id}`);
        const expEl = document.getElementById(`exp-${q.id}`);
        const expText = document.getElementById(`exp-text-${q.id}`);

        if (res.correct) {
          score += 1;
          sectionScores.get(q._sectionId).correct += 1;
          card.classList.add('is-correct');
          statusEl.textContent = '✓ Richtig';
        } else {
          card.classList.add('is-wrong');
          statusEl.textContent = res.answered ? '✕ Falsch' : '– Offen';
        }

        if (q.type === 'mc') {
          const userIdx = answers.get(q.id);
          root.querySelectorAll(`.option-btn[data-qid="${q.id}"]`).forEach((btn) => {
            btn.disabled = true;
            const idx = Number(btn.dataset.idx);
            if (idx === q.answer) {
              btn.classList.add('correct-choice');
            } else if (userIdx !== undefined && userIdx !== null && idx === Number(userIdx) && !res.correct) {
              btn.classList.add('wrong-choice');
            }
          });
        } else {
          const inp = document.getElementById(`input-${q.id}`);
          inp.disabled = true;
          inp.classList.add(res.correct ? 'input-correct' : 'input-wrong');
        }

        const correctDisplay =
          q.type === 'mc'
            ? q.options[q.answer]
            : q.displayAnswer || (q.accept ? q.accept[0] : String(q.numericAnswer));

        expText.innerHTML = `<strong>${escapeHtml(correctDisplay)}</strong> — ${escapeHtml(q.explanation)}`;
        expEl.classList.add('visible');
      });

      const total = allQuestions.length;
      const pct = total ? Math.round((score / total) * 100) : 0;
      const fb = getScoreFeedback(pct);

      const breakdownHtml =
        sectionScores.size > 1
          ? Array.from(sectionScores.values())
              .map((s) => `<span class="cat-badge">${escapeHtml(s.title)}: ${s.correct}/${s.total}</span>`)
              .join('')
          : `<span class="cat-badge">Punkte: ${score} von ${total}</span>`;

      resultBanner.innerHTML = `
        <div class="score-circle" style="--pct:${pct}">
          <span class="score-value">${pct}%</span>
        </div>
        <div class="result-copy">
          <h2>${escapeHtml(fb.title)} (${score}/${total})</h2>
          <p>${escapeHtml(fb.text)}</p>
          <div class="result-breakdown">${breakdownHtml}</div>
        </div>
        <div>
          <button type="button" class="btn-secondary" id="retry-btn">Nochmal versuchen</button>
        </div>
      `;
      resultBanner.classList.add('visible');

      if (submitBtn) submitBtn.disabled = true;
      if (submitNote) {
        submitNote.textContent = 'Ausgewertet! Ergebnis mit Datum & Uhrzeit gespeichert – du kannst jederzeit neu starten.';
      }

      const bodySubject =
        (document.body && document.body.dataset && document.body.dataset.subject) || '';
      const subjectKey = bodySubject || config.subjectKey || normalizeText(config.subjectName);
      const nowParts = getBerlinDateParts(new Date());
      const pad = (n) => String(n).padStart(2, '0');
      const weekdays = ['Sonntag', 'Montag', 'Dienstag', 'Mittwoch', 'Donnerstag', 'Freitag', 'Samstag'];
      const nowWeekday =
        weekdays[new Date(Date.UTC(nowParts.year, nowParts.month - 1, nowParts.day)).getUTCDay()];
      const breakdownList =
        sectionScores.size > 1
          ? Array.from(sectionScores.values()).map((s) => ({
              title: s.title,
              correct: s.correct,
              total: s.total
            }))
          : [];

      saveAttempt({
        subject: subjectKey,
        subjectName: config.subjectName || subjectKey,
        score: score,
        total: total,
        pct: pct,
        date: `${pad(nowParts.day)}.${pad(nowParts.month)}.${nowParts.year}`,
        time: `${pad(nowParts.hour)}:${pad(nowParts.minute)}:${pad(nowParts.second)}`,
        weekday: nowWeekday,
        timestamp: Date.now(),
        breakdown: breakdownList
      });

      const retryBtn = document.getElementById('retry-btn');
      if (retryBtn) {
        retryBtn.addEventListener('click', resetQuiz);
      }

      resultBanner.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }

    function resetQuiz() {
      submitted = false;
      answers.clear();
      resultBanner.classList.remove('visible');
      resultBanner.innerHTML = '';
      if (submitBtn) submitBtn.disabled = false;
      renderQuestions();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    if (submitBtn) {
      submitBtn.disabled = false;
      submitBtn.addEventListener('click', gradeQuiz);
    }

    renderQuestions();
  }

  function loadRecentAttempts() {
    try {
      const raw = global.localStorage && global.localStorage.getItem(HISTORY_STORAGE_KEY);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed.slice(0, MAX_STORED_ATTEMPTS) : [];
    } catch (_) {
      return [];
    }
  }

  function saveAttempt(attempt) {
    try {
      if (!global.localStorage) return;
      const list = loadRecentAttempts();
      list.unshift(attempt);
      global.localStorage.setItem(
        HISTORY_STORAGE_KEY,
        JSON.stringify(list.slice(0, MAX_STORED_ATTEMPTS))
      );
    } catch (_) {
      // Ignore storage errors (e.g. private mode restrictions)
    }
  }

  function clearRecentAttempts() {
    try {
      if (global.localStorage) {
        global.localStorage.removeItem(HISTORY_STORAGE_KEY);
      }
    } catch (_) {
      // Ignore storage errors
    }
  }

  function getSubjectDotClass(subject) {
    const key = normalizeText(subject);
    if (key.includes('mathe')) return 'dot-mathe';
    if (key.includes('deutsch')) return 'dot-deutsch';
    if (key.includes('englisch')) return 'dot-englisch';
    return 'dot-mathe';
  }

  function getResultToneClass(pct) {
    if (pct >= 80) return 'tone-good';
    if (pct >= 55) return 'tone-mid';
    return 'tone-low';
  }

  function renderRecentAttempts(containerId) {
    const container = document.getElementById(containerId);
    if (!container) return;

    const attempts = loadRecentAttempts();
    const hasAttempts = attempts.length > 0;

    const headerHtml = `
      <div class="recent-header">
        <div class="recent-title-group">
          <h2>Letzte Ergebnisse <span class="cat-badge">Letzte ${MAX_STORED_ATTEMPTS} Versuche</span></h2>
          <p class="recent-subtitle">Automatisch beim Abgeben mit Datum &amp; Uhrzeit gespeichert.</p>
        </div>
        ${
          hasAttempts
            ? '<button type="button" class="btn-ghost-sm" id="clear-attempts-btn">Verlauf löschen</button>'
            : ''
        }
      </div>
    `;

    let bodyHtml = '';
    if (!hasAttempts) {
      bodyHtml = `
        <div class="attempt-empty-banner">
          <strong>Noch keine Versuche gespeichert.</strong>
          <span>Sobald eine Challenge in Mathe, Deutsch oder Englisch abgegeben wird, erscheinen hier die letzten 2 Resultate mit Datum und Uhrzeit.</span>
        </div>
      `;
    } else {
      const slotLabels = ['Letzter Versuch', 'Vorletzter Versuch'];
      const cardsHtml = [0, 1]
        .map((idx) => {
          const item = attempts[idx];
          if (!item) {
            return `
              <article class="attempt-card is-empty">
                <div class="attempt-top">
                  <span class="attempt-order">${slotLabels[idx]}</span>
                </div>
                <p class="attempt-placeholder">Noch kein zweiter Versuch vorhanden.</p>
              </article>
            `;
          }

          const dotClass = getSubjectDotClass(item.subject || item.subjectName);
          const toneClass = getResultToneClass(Number(item.pct) || 0);
          const breakdownHtml =
            Array.isArray(item.breakdown) && item.breakdown.length > 1
              ? `<div class="attempt-breakdown">${item.breakdown
                  .map(
                    (b) =>
                      `<span class="topic-chip">${escapeHtml(b.title)}: ${Number(b.correct)}/${Number(b.total)}</span>`
                  )
                  .join('')}</div>`
              : '';

          return `
            <article class="attempt-card">
              <div class="attempt-top">
                <span class="attempt-subject">
                  <span class="nav-dot ${dotClass}" aria-hidden="true"></span>
                  <span>${escapeHtml(item.subjectName || item.subject)}</span>
                </span>
                <span class="attempt-order">${slotLabels[idx]}</span>
              </div>
              <div class="attempt-score-row">
                <div class="attempt-pct-badge ${toneClass}">${Number(item.pct)}%</div>
                <div class="attempt-score-text">
                  <strong>${Number(item.score)} von ${Number(item.total)} richtig</strong>
                  <span>Ergebnis</span>
                </div>
              </div>
              <div class="attempt-datetime">
                <span class="attempt-meta-chip">Datum: <strong>${escapeHtml(
                  item.weekday ? `${item.weekday}, ${item.date}` : item.date
                )}</strong></span>
                <span class="attempt-meta-chip">Uhrzeit: <strong>${escapeHtml(item.time)} Uhr</strong></span>
              </div>
              ${breakdownHtml}
            </article>
          `;
        })
        .join('');

      bodyHtml = `<div class="recent-grid">${cardsHtml}</div>`;
    }

    container.innerHTML = `<div class="recent-panel">${headerHtml}${bodyHtml}</div>`;

    const clearBtn = document.getElementById('clear-attempts-btn');
    if (clearBtn) {
      clearBtn.addEventListener('click', () => {
        clearRecentAttempts();
        renderRecentAttempts(containerId);
      });
    }
  }

  global.LevelUpDaily = {
    getDailyContext,
    createRng,
    seededShuffle,
    pickDailyCycle,
    startCountdown,
    mountQuiz,
    getRecentAttempts: loadRecentAttempts,
    clearRecentAttempts,
    renderRecentAttempts
  };
})(window);
